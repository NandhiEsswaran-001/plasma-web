'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ReactNode } from 'react'

interface ButtonProps {
  children: ReactNode
  href?: string
  onClick?: () => void
  variant?: 'primary' | 'secondary'
  className?: string
}

export default function Button({
  children,
  href,
  onClick,
  variant = 'primary',
  className = '',
}: ButtonProps) {
  const baseClasses =
    'px-8 py-3 rounded-lg font-semibold text-lg transition-all duration-300 cursor-pointer inline-block text-center'

  const variantClasses = {
    primary:
      'bg-gradient-to-r from-neon-cyan to-neon-magenta text-white shadow-neon-soft hover:shadow-neon-cyan hover:scale-105',
    secondary:
      'border-2 border-neon-cyan text-neon-cyan hover:bg-neon-cyan hover:text-dark-bg hover:shadow-neon-cyan',
  }

  const buttonContent = (
    <motion.div
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={`${baseClasses} ${variantClasses[variant]} ${className}`}
      onClick={onClick}
    >
      {children}
    </motion.div>
  )

  if (href) {
    return <Link href={href}>{buttonContent}</Link>
  }

  return buttonContent
}

