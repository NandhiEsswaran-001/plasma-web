'use client'

import Link from 'next/link'
import { Mail, Linkedin, Github } from 'lucide-react'
import { motion } from 'framer-motion'

export default function Footer() {
  const socialLinks = [
    { icon: Mail, href: 'mailto:contact@plasmaweb.com', label: 'Email' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
    { icon: Github, href: '#', label: 'GitHub' },
  ]

  return (
    <footer className="bg-dark-secondary border-t border-neon-cyan/20 mt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0">
          <div className="text-center md:text-left">
            <h3 className="font-orbitron text-xl font-bold text-gradient mb-2">
              PlasmaWeb
            </h3>
            <p className="text-gray-400 text-sm">
              © 2025 PlasmaWeb. All rights reserved.
            </p>
          </div>

          <div className="flex items-center space-x-6">
            {socialLinks.map(({ icon: Icon, href, label }) => (
              <motion.a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.2, y: -5 }}
                whileTap={{ scale: 0.9 }}
                className="text-gray-400 hover:text-neon-cyan transition-colors duration-300"
                aria-label={label}
              >
                <Icon size={24} />
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}

