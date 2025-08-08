'use client'

import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Check, X } from 'lucide-react'
import { useState } from 'react'

const plans = [
  {
    name: "Free",
    price: { monthly: 0, yearly: 0 },
    description: "Perfect for getting started",
    features: [
      "Basic templates",
      "720p exports",
      "15s max duration",
      "Watermarked exports",
      "1GB storage",
      "Community support"
    ],
    limitations: [
      "No AI generation",
      "No team features",
      "Limited export formats"
    ],
    popular: false,
    color: "border-gray-600"
  },
  {
    name: "Pro",
    price: { monthly: 21, yearly: 210 },
    description: "For professionals and creators",
    features: [
      "All Free features",
      "AI-powered generation",
      "4K exports",
      "No watermarks",
      "All export formats",
      "Priority rendering",
      "10GB storage",
      "Email support",
      "Custom templates"
    ],
    limitations: [],
    popular: true,
    color: "border-primary"
  },
  {
    name: "Team",
    price: { monthly: 49, yearly: 490 },
    description: "For teams and agencies",
    features: [
      "All Pro features",
      "5 team members",
      "Shared library",
      "Real-time collaboration",
      "Team analytics",
      "50GB storage",
      "Priority support",
      "Custom branding",
      "API access"
    ],
    limitations: [],
    popular: false,
    color: "border-secondary"
  }
]

export function Pricing() {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly')

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Choose Your
            <span className="gradient-text"> Plan</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8">
            Start free and upgrade as you grow. All plans include our core features.
          </p>

          {/* Billing toggle */}
          <div className="flex items-center justify-center gap-4 mb-12">
            <span className={`text-sm ${billingCycle === 'monthly' ? 'text-white' : 'text-gray-400'}`}>
              Monthly
            </span>
            <button
              onClick={() => setBillingCycle(billingCycle === 'monthly' ? 'yearly' : 'monthly')}
              className="relative w-16 h-8 bg-gray-700 rounded-full p-1 transition-colors"
            >
              <motion.div
                className="w-6 h-6 bg-primary rounded-full"
                animate={{ x: billingCycle === 'yearly' ? 32 : 0 }}
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
              />
            </button>
            <span className={`text-sm ${billingCycle === 'yearly' ? 'text-white' : 'text-gray-400'}`}>
              Yearly
              <span className="text-primary ml-1">(Save 20%)</span>
            </span>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className={`card relative ${plan.popular ? 'ring-2 ring-primary' : ''}`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-primary text-black px-4 py-1 rounded-full text-sm font-semibold">
                    Most Popular
                  </span>
                </div>
              )}

              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                <p className="text-gray-400 mb-4">{plan.description}</p>
                <div className="mb-6">
                  <span className="text-4xl font-bold">
                    ${plan.price[billingCycle]}
                  </span>
                  {plan.price[billingCycle] > 0 && (
                    <span className="text-gray-400 ml-2">
                      /{billingCycle === 'yearly' ? 'year' : 'month'}
                    </span>
                  )}
                </div>
              </div>

              <div className="space-y-4 mb-8">
                <h4 className="font-semibold text-white mb-3">Features:</h4>
                {plan.features.map((feature) => (
                  <div key={feature} className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-primary flex-shrink-0" />
                    <span className="text-gray-300 text-sm">{feature}</span>
                  </div>
                ))}
                {plan.limitations.map((limitation) => (
                  <div key={limitation} className="flex items-center gap-3">
                    <X className="w-5 h-5 text-gray-500 flex-shrink-0" />
                    <span className="text-gray-500 text-sm">{limitation}</span>
                  </div>
                ))}
              </div>

              <Button 
                className={`w-full ${plan.name === 'Free' ? 'btn-secondary' : 'btn-primary'}`}
                variant={plan.name === 'Free' ? 'outline' : 'default'}
              >
                {plan.name === 'Free' ? 'Get Started' : 'Choose Plan'}
              </Button>
            </motion.div>
          ))}
        </div>

        {/* FAQ */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-20 text-center"
        >
          <h3 className="text-2xl font-bold mb-8">Frequently Asked Questions</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto text-left">
            <div>
              <h4 className="font-semibold mb-2">Can I cancel anytime?</h4>
              <p className="text-gray-400 text-sm">Yes, you can cancel your subscription at any time. No long-term contracts.</p>
            </div>
            <div>
              <h4 className="font-semibold mb-2">What export formats are supported?</h4>
              <p className="text-gray-400 text-sm">After Effects (.aep, .mogrt), DaVinci Resolve (.drp), 3D formats (GLTF/GLB, FBX), and video (MP4).</p>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Is there a free trial?</h4>
              <p className="text-gray-400 text-sm">Yes, all paid plans come with a 7-day free trial. No credit card required.</p>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Can I upgrade or downgrade?</h4>
              <p className="text-gray-400 text-sm">Yes, you can change your plan at any time. Changes take effect immediately.</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
