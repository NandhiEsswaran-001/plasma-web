'use client'

import { motion } from 'framer-motion'
import { Globe, BarChart3 } from 'lucide-react'
import Button from '@/components/Button'
import ServiceCard from '@/components/ServiceCard'

export default function Home() {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-dark-bg via-dark-secondary to-dark-bg">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(0,255,255,0.1),transparent_50%)]"></div>
          <motion.div
            animate={{
              backgroundPosition: ['0% 0%', '100% 100%'],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              repeatType: 'reverse',
            }}
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage: `linear-gradient(45deg, transparent 30%, rgba(0,255,255,0.1) 50%, transparent 70%)`,
              backgroundSize: '200% 200%',
            }}
          />
        </div>

        <div className="container mx-auto px-4 relative z-10 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="font-orbitron text-5xl md:text-7xl font-bold mb-6 text-gradient glow-cyan"
          >
            PlasmaWeb
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-2xl md:text-3xl font-semibold mb-4 text-gray-300"
          >
            Igniting Your Digital Presence
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg md:text-xl text-gray-400 mb-12 max-w-2xl mx-auto"
          >
            We create stunning, high-performance websites and custom dashboards
            that help your business thrive in the digital world.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Button href="/contact" variant="primary">
              Get Started
            </Button>
            <Button href="/services" variant="secondary">
              View Services
            </Button>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 bg-dark-secondary">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl mx-auto text-center"
          >
            <h2 className="font-orbitron text-4xl font-bold text-gradient mb-6">
              About PlasmaWeb
            </h2>
            <p className="text-lg text-gray-300 leading-relaxed mb-4">
              We are a modern web development agency specializing in creating
              fast, responsive, and visually stunning websites for local
              businesses and events. Our custom dashboard solutions help you
              track and visualize your data in real-time.
            </p>
            <p className="text-lg text-gray-300 leading-relaxed">
              With a focus on cutting-edge design and seamless user experiences,
              we bring your digital vision to life.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Service Preview Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-orbitron text-4xl font-bold text-gradient text-center mb-12"
          >
            Our Services
          </motion.h2>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <ServiceCard
              title="Website Development"
              description="We create high-performance, responsive websites for local businesses and events that stand out and drive results."
              icon={Globe}
              delay={0.2}
            />
            <ServiceCard
              title="Custom Dashboards"
              description="We design data-driven dashboards for analytics and real-time tracking to help you make informed decisions."
              icon={BarChart3}
              delay={0.4}
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-dark-secondary">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="font-orbitron text-4xl font-bold text-gradient mb-6">
              Let's Build Something Amazing
            </h2>
            <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto">
              Ready to transform your digital presence? Get in touch and let's
              discuss your project.
            </p>
            <Button href="/contact" variant="primary">
              Start Your Project
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

