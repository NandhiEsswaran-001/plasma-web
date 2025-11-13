'use client'

import { motion } from 'framer-motion'
import PriceCard from '@/components/PriceCard'

export default function Pricing() {
  const plans = [
    {
      title: 'Basic Plan',
      price: '$499',
      features: [
        '1-page responsive website',
        'Mobile-optimized design',
        'Basic SEO setup',
        'Contact form integration',
        'Social media links',
        '1 month support',
      ],
      popular: false,
    },
    {
      title: 'Pro Plan',
      price: '$1,299',
      features: [
        '3-5 page website',
        'Custom dashboard integration',
        'Advanced contact forms',
        'Analytics setup',
        'Performance optimization',
        '3 months support',
      ],
      popular: true,
    },
    {
      title: 'Premium Plan',
      price: 'Custom',
      features: [
        'Unlimited pages',
        'Custom dashboard development',
        'Advanced animations',
        'CMS setup',
        'E-commerce integration',
        '6 months support',
        'Priority support',
      ],
      popular: false,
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
            Transparent Pricing
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-center text-gray-400 text-lg mb-16 max-w-2xl mx-auto"
          >
            Choose the plan that fits your needs. All plans include responsive
            design and modern aesthetics.
          </motion.p>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {plans.map((plan, index) => (
              <PriceCard
                key={plan.title}
                title={plan.title}
                price={plan.price}
                features={plan.features}
                delay={index * 0.2}
                popular={plan.popular}
              />
            ))}
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="text-center text-gray-400 mt-12"
          >
            Need a custom solution?{' '}
            <a
              href="/contact"
              className="text-neon-cyan hover:text-neon-magenta transition-colors"
            >
              Contact us
            </a>{' '}
            for a personalized quote.
          </motion.p>
        </div>
      </section>
    </div>
  )
}

