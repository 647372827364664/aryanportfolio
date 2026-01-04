'use client'

import { motion, HTMLMotionProps } from 'framer-motion'
import { ReactNode } from 'react'

interface ButtonProps extends Omit<HTMLMotionProps<'button'>, 'children'> {
  children: ReactNode
  variant?: 'primary' | 'secondary' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
}

export const Button = ({ 
  children, 
  variant = 'primary', 
  size = 'md',
  className = '',
  ...props 
}: ButtonProps) => {
  const baseStyles = 'font-medium rounded-sm transition-colors inline-flex items-center justify-center gap-2'
  
  const variantStyles = {
    primary: 'bg-white text-black hover:bg-white-secondary',
    secondary: 'border border-white/20 text-white hover:bg-white/5',
    ghost: 'text-white hover:bg-white/5',
  }
  
  const sizeStyles = {
    sm: 'px-4 py-2 text-fluid-xs',
    md: 'px-6 py-3 text-fluid-sm',
    lg: 'px-8 py-4 text-fluid-base',
  }

  return (
    <motion.button
      whileHover={{ y: -2, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={`${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  )
}

interface CardProps {
  children: ReactNode
  className?: string
  hover?: boolean
}

export const Card = ({ children, className = '', hover = true }: CardProps) => {
  return (
    <motion.div
      whileHover={hover ? { y: -4, scale: 1.015 } : {}}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className={`bg-black-elevated rounded-sm shadow-matte ${className}`}
    >
      {children}
    </motion.div>
  )
}

interface SectionHeaderProps {
  title: string
  subtitle?: string
  className?: string
}

export const SectionHeader = ({ title, subtitle, className = '' }: SectionHeaderProps) => {
  return (
    <div className={`text-center ${className}`}>
      <h2 className="text-fluid-3xl md:text-fluid-4xl font-bold mb-4">{title}</h2>
      <div className="w-20 h-0.5 bg-white mx-auto mb-4" />
      {subtitle && (
        <p className="text-white-secondary text-fluid-base md:text-fluid-lg max-w-2xl mx-auto">
          {subtitle}
        </p>
      )}
    </div>
  )
}
