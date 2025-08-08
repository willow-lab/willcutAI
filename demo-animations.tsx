'use client'

import { motion } from 'framer-motion'
import { Play, Pause } from 'lucide-react'
import { useState } from 'react'

export function DemoAnimations() {
  const [isPlaying, setIsPlaying] = useState(true)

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
            See WillCutAI
            <span className="gradient-text"> in Action</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Watch our AI-powered animations in action. These are real examples created with WillCutAI.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* 2D Animation Demo */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="relative">
              <div className="aspect-video bg-gradient-to-br from-primary/20 to-secondary/20 rounded-xl p-8 flex items-center justify-center overflow-hidden">
                {/* Animated text demo */}
                <motion.div
                  animate={isPlaying ? {
                    scale: [1, 1.2, 1],
                    rotate: [0, 5, -5, 0],
                  } : {}}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="text-center"
                >
                  <motion.h3
                    animate={isPlaying ? {
                      color: ["#00ffff", "#ff00ff", "#0066ff", "#00ffff"],
                    } : {}}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="text-4xl font-bold mb-4 neon-glow"
                  >
                    WILLCUTAI
                  </motion.h3>
                  <motion.p
                    animate={isPlaying ? {
                      opacity: [0.5, 1, 0.5],
                    } : {}}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="text-xl text-gray-300"
                  >
                    AI-Powered Animation
                  </motion.p>
                </motion.div>
              </div>
              
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className="absolute top-4 right-4 bg-black/50 hover:bg-black/70 rounded-full p-2 transition-colors"
              >
                {isPlaying ? (
                  <Pause className="w-5 h-5 text-white" />
                ) : (
                  <Play className="w-5 h-5 text-white" />
                )}
              </button>
            </div>
            
            <div>
              <h3 className="text-2xl font-bold mb-3">2D Animation</h3>
              <p className="text-gray-400 mb-4">
                Kinetic typography with Iman Gadzhi style. High-energy motion, 
                bold colors, and dramatic text animations.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-primary/20 text-primary rounded-full text-sm">
                  Kinetic Typography
                </span>
                <span className="px-3 py-1 bg-secondary/20 text-secondary rounded-full text-sm">
                  High Energy
                </span>
                <span className="px-3 py-1 bg-accent/20 text-accent rounded-full text-sm">
                  Neon Colors
                </span>
              </div>
            </div>
          </motion.div>

          {/* 3D Animation Demo */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="relative">
              <div className="aspect-video bg-gradient-to-br from-accent/20 to-primary/20 rounded-xl p-8 flex items-center justify-center overflow-hidden">
                {/* 3D cube demo */}
                <motion.div
                  animate={isPlaying ? {
                    rotateX: [0, 360],
                    rotateY: [0, 360],
                  } : {}}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  className="w-32 h-32 relative"
                  style={{ transformStyle: 'preserve-3d' }}
                >
                  {/* Cube faces */}
                  <div className="absolute w-32 h-32 bg-primary/80 border border-primary" style={{ transform: 'rotateY(0deg) translateZ(64px)' }} />
                  <div className="absolute w-32 h-32 bg-secondary/80 border border-secondary" style={{ transform: 'rotateY(90deg) translateZ(64px)' }} />
                  <div className="absolute w-32 h-32 bg-accent/80 border border-accent" style={{ transform: 'rotateY(180deg) translateZ(64px)' }} />
                  <div className="absolute w-32 h-32 bg-primary/80 border border-primary" style={{ transform: 'rotateY(270deg) translateZ(64px)' }} />
                  <div className="absolute w-32 h-32 bg-secondary/80 border border-secondary" style={{ transform: 'rotateX(90deg) translateZ(64px)' }} />
                  <div className="absolute w-32 h-32 bg-accent/80 border border-accent" style={{ transform: 'rotateX(-90deg) translateZ(64px)' }} />
                </motion.div>
              </div>
              
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className="absolute top-4 right-4 bg-black/50 hover:bg-black/70 rounded-full p-2 transition-colors"
              >
                {isPlaying ? (
                  <Pause className="w-5 h-5 text-white" />
                ) : (
                  <Play className="w-5 h-5 text-white" />
                )}
              </button>
            </div>
            
            <div>
              <h3 className="text-2xl font-bold mb-3">3D Animation</h3>
              <p className="text-gray-400 mb-4">
                Dynamic 3D objects with camera motion, lighting effects, 
                and particle systems. Export to GLTF/GLB and FBX formats.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-primary/20 text-primary rounded-full text-sm">
                  3D Objects
                </span>
                <span className="px-3 py-1 bg-secondary/20 text-secondary rounded-full text-sm">
                  Camera Motion
                </span>
                <span className="px-3 py-1 bg-accent/20 text-accent rounded-full text-sm">
                  Particle Effects
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Export formats showcase */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-20 text-center"
        >
          <h3 className="text-2xl font-bold mb-8">Export to Professional Formats</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {[
              { name: 'After Effects', format: '.aep, .mogrt', color: 'text-primary' },
              { name: 'DaVinci Resolve', format: '.drp', color: 'text-secondary' },
              { name: '3D Formats', format: 'GLTF/GLB, FBX', color: 'text-accent' },
              { name: 'Video', format: 'MP4, MOV', color: 'text-primary' },
            ].map((format) => (
              <div key={format.name} className="card text-center">
                <h4 className={`font-semibold mb-2 ${format.color}`}>{format.name}</h4>
                <p className="text-gray-400 text-sm">{format.format}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
