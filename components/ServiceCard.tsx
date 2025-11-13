'use client'

import { motion } from 'framer-motion'
import { ReactNode } from 'react'
import { LucideIcon } from 'lucide-react'

interface ServiceCardProps {
  title: string
  description: string
  icon: LucideIcon
  delay?: number
}

export default function ServiceCard({
  title,
  description,
  icon: Icon,
  delay = 0,
}: ServiceCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay }}
      whileHover={{ y: -10, scale: 1.02 }}
      className="bg-dark-secondary border border-neon-cyan/30 rounded-xl p-8 hover:border-neon-cyan hover:shadow-neon-soft transition-all duration-300 cursor-pointer group"
    >
      <div className="flex flex-col items-center text-center space-y-4">
        <motion.div
          whileHover={{ rotate: 360 }}
          transition={{ duration: 0.6 }}
          className="text-neon-cyan group-hover:text-neon-magenta transition-colors"
        >
          <Icon size={48} />
        </motion.div>
        <h3 className="font-orbitron text-2xl font-bold text-gradient">
          {title}
        </h3>
        <p className="text-gray-400 leading-relaxed">{description}</p>
      </div>
    </motion.div>
  )
}

