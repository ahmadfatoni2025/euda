const EXTERNAL_LINK = /^(https?:)?\/\//i

const VARIANT_CLASSES = {
  primary:
    'border-transparent bg-[linear-gradient(180deg,#1c3a97_0%,#142d88_100%)] text-white shadow-[0_16px_30px_-16px_rgba(20,45,136,0.75)] hover:text-white hover:brightness-110',
  blue: 'border-transparent bg-[linear-gradient(180deg,#3f7bff_0%,#2f6bff_100%)] text-white shadow-[0_16px_30px_-16px_rgba(47,107,255,0.7)] hover:text-white hover:brightness-105',
  light:
    'border-transparent bg-white text-primary shadow-[0_14px_30px_-16px_rgba(15,23,42,0.4)] hover:text-primary-dark',
  glass:
    'border-white/[0.62] bg-white/[0.24] text-white backdrop-blur-[10px] hover:bg-white/[0.34] hover:text-white',
  outline:
    'border-border-strong bg-white text-ink hover:border-blue hover:text-blue',
  whatsapp:
    'border-transparent bg-[#059669] text-white shadow-[0_16px_30px_-16px_rgba(5,150,105,0.65)] hover:bg-[#047857] hover:text-white',
}

const SIZE_CLASSES = {
  sm: 'px-4 py-[10px] text-[12.5px]',
  lg: 'px-[30px] py-4 text-[15px] max-[480px]:px-6 max-[480px]:py-[15px] max-[480px]:text-sm',
}

export default function ButtonLink({
  href,
  to,
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  onClick,
  ...rest
}) {
  const targetHref = to || href || '#'
  const isExternal = EXTERNAL_LINK.test(targetHref)
  const classes = [
    'inline-flex items-center justify-center gap-[9px] rounded-pill border px-6 py-[14px] text-center text-sm font-bold whitespace-nowrap transition-[transform,background-color,box-shadow,color,filter] duration-[180ms] hover:-translate-y-px active:translate-y-0',
    VARIANT_CLASSES[variant] || VARIANT_CLASSES.primary,
    size !== 'md' ? SIZE_CLASSES[size] : '',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  const handleClick = (event) => {
    if (to && !isExternal) {
      event.preventDefault()
      if (window.location.pathname !== to) {
        window.history.pushState({}, '', to)
        window.dispatchEvent(new PopStateEvent('popstate'))
      }
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
    if (onClick) onClick(event)
  }

  return (
    <a
      className={classes}
      href={targetHref}
      target={isExternal ? '_blank' : undefined}
      rel={isExternal ? 'noreferrer' : undefined}
      onClick={handleClick}
      {...rest}
    >
      {children}
    </a>
  )
}
