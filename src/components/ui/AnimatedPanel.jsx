import { motion } from 'framer-motion'

export default function AnimatedPanel({
  as = 'article',
  className = '',
  delay = 0,
  hoverScale,
  children,
  ...rest
}) {
  const MotionTag = motion[as] || motion.article

  return (
    <MotionTag
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.32, delay }}
      whileHover={hoverScale ? { scale: hoverScale } : undefined}
      className={className}
      {...rest}
    >
      {children}
    </MotionTag>
  )
}
