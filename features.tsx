'use client'

import { motion } from 'framer-motion'
import { 
  Zap, 
  Palette, 
  Download, 
  Users, 
  Sparkles, 
  Globe,
  Video,
  FileVideo,
  Layers,
  Settings
} from 'lucide-react'

const features = [
  {
    icon: Sparkles,
    title: "AI-Powered Generation",
    description: "Create animations from text prompts with advanced AI models. Support for Iman Gadzhi style and custom presets.",
    color: "text-primary"
  },
  {
    icon: Palette,
    title: "2D & 3D Editor",
    description: "Dual-mode editor with timeline, keyframes, and live preview. Support for both 2D and 3D animations.",
    color: "text-secondary"
  },
  {
    icon: Download,
    title: "Professional Export",
    description: "Export to After Effects (.aep, .mogrt), DaVinci Resolve (.drp), 3D formats (GLTF/GLB, FBX), and video (MP4).",
    color: "text-accent"
  },
  {
    icon: Users,
    title: "Team Collaboration",
    description: "Real-time collaboration with team members. Share projects, templates, and assets seamlessly.",
    color: "text-primary"
  },
  {
    icon: Layers,
    title: "Template Library",
    description: "Extensive library of pre-built templates. Search, filter, and customize to fit your needs.",
    color: "text-secondary"
  },
  {
    icon: Settings,
    title: "Advanced Controls",
    description: "Fine-tune every aspect of your animation with professional-grade controls and effects.",
    color: "text-accent"
  }
]

export function Features() {
  return (
    <section className="py-24 bg-background-secondary">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Everything You Need to Create
            <span className="gradient-text"> Amazing Animations</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            From AI-powered generation to professional export formats, WillCutAI provides 
            all the tools you need to create stunning animations.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="card group hover:scale-105 transition-transform duration-300"
            >
              <div className={`${feature.color} mb-4`}>
                <feature.icon className="w-12 h-12" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-white">
                {feature.title}
              </h3>
              <p className="text-gray-400 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Additional features */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-20 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
        >
          <div>
            <h3 className="text-3xl font-bold mb-6">
              <span className="gradient-text">Iman Gadzhi Style</span> Built-In
            </h3>
            <p className="text-gray-300 mb-6 text-lg">
              Create high-energy, kinetic typography animations with our built-in Gadzhi style preset. 
              Features include:
            </p>
            <ul className="space-y-3 text-gray-400">
              <li className="flex items-center gap-3">
                <Zap className="w-5 h-5 text-primary" />
                Kinetic typography with dramatic text animations
              </li>
              <li className="flex items-center gap-3">
                <Video className="w-5 h-5 text-secondary" />
                High-energy motion with fast cuts and zoom effects
              </li>
              <li className="flex items-center gap-3">
                <Palette className="w-5 h-5 text-accent" />
                Bold neon colors and glitch effects
              </li>
              <li className="flex items-center gap-3">
                <FileVideo className="w-5 h-5 text-primary" />
                Audio synchronization and beat matching
              </li>
            </ul>
          </div>
          
          <div className="relative">
            <div className="aspect-video bg-gradient-to-br from-primary/20 to-secondary/20 rounded-xl p-8 flex items-center justify-center">
              <div className="text-center">
                <Sparkles className="w-16 h-16 text-primary mx-auto mb-4" />
                <h4 className="text-xl font-semibold mb-2">Gadzhi Style</h4>
                <p className="text-gray-400">High-energy animations</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
