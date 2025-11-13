'use client'

import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import Button from './Button'

interface PriceCardProps {
  title: string
  price: string
  features: string[]
  delay?: number
  popular?: boolean
}

export default function PriceCard({
  title,
  price,
  features,
  delay = 0,
  popular = false,
}: PriceCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay }}
      whileHover={{ y: -15, scale: 1.03 }}
      className={`relative bg-dark-secondary border rounded-xl p-8 transition-all duration-300 cursor-pointer ${
        popular
          ? 'border-neon-cyan shadow-neon-cyan scale-105'
          : 'border-neon-cyan/30 hover:border-neon-cyan hover:shadow-neon-soft'
      }`}
    >
      {popular && (
        <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-neon-cyan to-neon-magenta text-dark-bg px-4 py-1 rounded-full text-sm font-bold">
          POPULAR
        </div>
      )}

      <div className="text-center mb-8">
        <h3 className="font-orbitron text-2xl font-bold text-gradient mb-4">
          {title}
        </h3>
        <div className="text-4xl font-bold text-neon-cyan mb-2">{price}</div>
      </div>

      <ul className="space-y-4 mb-8">
        {features.map((feature, index) => (
          <li key={index} className="flex items-start space-x-3">
            <Check
              size={20}
              className="text-neon-cyan flex-shrink-0 mt-1"
            />
            <span className="text-gray-300">{feature}</span>
          </li>
        ))}
      </ul>

      <div className="text-center">
        <Button href="/contact" variant={popular ? 'primary' : 'secondary'}>
          Get Quote
        </Button>
      </div>
    </motion.div>
  )
}

