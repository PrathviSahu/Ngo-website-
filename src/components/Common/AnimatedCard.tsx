import { motion } from 'framer-motion'
import { ReactNode } from 'react'
import { cardHover } from '../../animations/variants'

interface AnimatedCardProps {
  children: ReactNode
  className?: string
  onClick?: () => void
  hover?: boolean
}

export const AnimatedCard = ({ 
  children, 
  className = '', 
  onClick,
  hover = true 
}: AnimatedCardProps) => {
  return (
    <motion.div
      className={`bg-white rounded-xl shadow-md p-6 ${onClick ? 'cursor-pointer' : ''} ${className}`}
      variants={hover ? cardHover : undefined}
      initial="rest"
      whileHover={hover ? "hover" : undefined}
      onClick={onClick}
    >
      {children}
    </motion.div>
  )
}
