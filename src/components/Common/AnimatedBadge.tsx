import { motion } from 'framer-motion'
import { pulseAnimation } from '../../animations/variants'

interface AnimatedBadgeProps {
  children: React.ReactNode
  variant?: 'success' | 'danger' | 'warning' | 'info'
  pulse?: boolean
}

export const AnimatedBadge = ({ 
  children, 
  variant = 'info',
  pulse = false 
}: AnimatedBadgeProps) => {
  const variantClasses = {
    success: 'bg-green-100 text-green-800',
    danger: 'bg-red-100 text-red-800',
    warning: 'bg-yellow-100 text-yellow-800',
    info: 'bg-blue-100 text-blue-800',
  }

  return (
    <motion.span
      className={`px-3 py-1 rounded-full text-sm font-semibold ${variantClasses[variant]}`}
      animate={pulse ? pulseAnimation : undefined}
    >
      {children}
    </motion.span>
  )
}
