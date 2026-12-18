import { useEffect, useRef, useState } from 'react'
import SiteFooter from './components/layout/SiteFooter'
import SiteHeader from './components/layout/SiteHeader'
import AboutSection from './components/sections/AboutSection'
import ContactSection from './components/sections/ContactSection'
import CtaSection from './components/sections/CtaSection'
import FeaturesSection from './components/sections/FeaturesSection'
import GallerySection from './components/sections/GallerySection'
import HeroSection from './components/sections/HeroSection'
import LoginSection from './components/sections/login'
import LogoSection from './components/sections/LogoSection'
import ProgramSection from './components/sections/ProgramSection'
import VisiMisiSection from './components/sections/VisiMisiSection'
import { ScrollTrigger, gsap, prefersReducedMotion, useGSAP } from './lib/gsap'

export default function App() {
  const pageRef = useRef(null)
  const [pathname, setPathname] = useState(() => window.location.pathname)
  const isLoginPage = pathname === '/login'

  useEffect(() => {
    const handlePopState = () => {
      setPathname(window.location.pathname)
    }
    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  useGSAP(
    () => {
      if (isLoginPage || prefersReducedMotion()) return

      const revealItems = gsap.utils.toArray('[data-reveal]', pageRef.current)
      if (!revealItems.length) return

      gsap.set(revealItems, { y: 28, autoAlpha: 0 })

      ScrollTrigger.batch(revealItems, {
        start: 'top 88%',
        once: true,
        onEnter: (batch) =>
          gsap.to(batch, {
            y: 0,
            autoAlpha: 1,
            duration: 0.75,
            ease: 'power3.out',
            stagger: 0.08,
            overwrite: true,
          }),
      })
    },
    { scope: pageRef, dependencies: [isLoginPage] },
  )

  return (
    <div ref={pageRef}>
      <a
        className="absolute -top-20 left-4 z-[100] rounded-[12px] bg-white px-[18px] py-3 font-bold text-ink shadow-soft transition-[top] duration-200 focus:top-4"
        href="#konten"
      >
        Lewati ke konten
      </a>

      {isLoginPage ? (
        <main id="konten">
          <LoginSection />
        </main>
      ) : (
        <>
          <SiteHeader />

          <main id="konten">
            <HeroSection />
            <LogoSection />
            <ProgramSection />
            <FeaturesSection />
            <AboutSection />
            <VisiMisiSection />
            <GallerySection />
            <CtaSection />
          </main>

          <SiteFooter />
        </>
      )}
    </div>
  )
}
