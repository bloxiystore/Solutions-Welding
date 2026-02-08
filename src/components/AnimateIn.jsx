import { motion } from 'framer-motion'

const defaultVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, delay: i * 0.08 },
  }),
}

/**
 * Subtle scroll-in animation for sections and cards.
 * Use once per section or wrap list children for staggered reveal.
 */
export default function AnimateIn({
  children,
  className = '',
  as = 'div',
  delay = 0,
  once = true,
  variants = defaultVariants,
  ...props
}) {
  const Component = motion[as] || motion.div
  return (
    <Component
      initial="hidden"
      whileInView="visible"
      viewport={{ once, margin: '-40px' }}
      variants={variants}
      custom={delay}
      className={className}
      {...props}
    >
      {children}
    </Component>
  )
}
