import { forwardRef } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

const base =
  'inline-flex items-center justify-center font-medium rounded-industrial border-2 transition-all duration-250 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 disabled:opacity-60 disabled:pointer-events-none'

const variants = {
  primary:
    'bg-primary text-white border-primary hover:bg-primary-dark hover:border-primary-dark active:scale-[0.98] shadow-card hover:shadow-card-hover',
  outline:
    'bg-transparent text-charcoal border-accent hover:bg-accent/5 hover:text-accent active:scale-[0.98]',
  outlineLight:
    'bg-transparent text-white border-white/80 hover:bg-white/10 hover:border-white active:scale-[0.98]',
  dark: 'bg-white text-charcoal border-white hover:bg-off-white hover:border-off-white hover:text-charcoal active:scale-[0.98]',
}

const sizes = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-base',
  lg: 'px-8 py-4 text-lg',
}

function ButtonInner({ variant = 'primary', size = 'md', className = '', children, ...props }, ref) {
  return (
    <motion.span
      ref={ref}
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
      whileHover={{ y: -1 }}
      whileTap={{ y: 0 }}
      transition={{ duration: 0.15 }}
      {...props}
    >
      {children}
    </motion.span>
  )
}

const ButtonInnerForwarded = forwardRef(ButtonInner)

export default function Button({
  to,
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  type = 'button',
  ...rest
}) {
  if (to) {
    return (
      <Link to={to} className="inline-block focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 rounded-industrial w-fit">
        <ButtonInnerForwarded variant={variant} size={size} className={className}>
          {children}
        </ButtonInnerForwarded>
      </Link>
    )
  }
  return (
    <button
      type={type}
      className="rounded-industrial w-fit"
      {...rest}
    >
      <ButtonInnerForwarded variant={variant} size={size} className={className}>
        {children}
      </ButtonInnerForwarded>
    </button>
  )
}
