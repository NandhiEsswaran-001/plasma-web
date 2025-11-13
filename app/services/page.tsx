'use client'

import { motion } from 'framer-motion'
import { Globe, BarChart3, Zap, Shield, Smartphone, Code } from 'lucide-react'
import ServiceCard from '@/components/ServiceCard'

export default function Services() {
  const services = [
    {
      title: 'Website Development',
      description:
        'We create high-performance, responsive websites for local businesses and events. Our sites are fast, SEO-optimized, and designed to convert visitors into customers.',
      icon: Globe,
    },
    {
      title: 'Custom Dashboards',
      description:
        'We design data-driven dashboards for analytics and real-time tracking. Visualize your business metrics and make informed decisions with beautiful, intuitive interfaces.',
      icon: BarChart3,
    },
    {
      title: 'Responsive Design',
      description:
        'Every website we build is fully responsive, ensuring a perfect experience across all devices - from mobile phones to large desktop screens.',
      icon: Smartphone,
    },
    {
      title: 'Performance Optimization',
      description:
        'We optimize your website for speed and performance, ensuring fast load times and smooth user experiences that keep visitors engaged.',
      icon: Zap,
    },
    {
      title: 'Modern Tech Stack',
      description:
        'Built with the latest technologies including Next.js, React, and modern CSS frameworks to ensure your site is future-proof and maintainable.',
      icon: Code,
    },
    {
      title: 'Secure & Reliable',
      description:
        'Security is our priority. We implement best practices to keep your website and data safe, with regular updates and monitoring.',
      icon: Shield,
    },
  ]

  return (
    <div className="pt-20 min-h-screen">
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="font-orbitron text-5xl font-bold text-gradient text-center mb-4"
          >
            Our Expertise
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-center text-gray-400 text-lg mb-16 max-w-2xl mx-auto"
          >
            We offer comprehensive web development and digital solutions tailored
            to your business needs.
          </motion.p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <ServiceCard
                key={service.title}
                title={service.title}
                description={service.description}
                icon={service.icon}
                delay={index * 0.1}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

