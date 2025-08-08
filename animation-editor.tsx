'use client'

import { useEffect, useRef, useState } from 'react'
import { Stage, Layer, Text, Rect, Circle } from 'react-konva'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, Box, Sphere } from '@react-three/drei'
import { motion } from 'framer-motion'

interface AnimationEditorProps {
  mode: '2d' | '3d'
  selectedTool: string
  currentTime: number
}

export function AnimationEditor({ mode, selectedTool, currentTime }: AnimationEditorProps) {
  const [elements, setElements] = useState<any[]>([])
  const [selectedElement, setSelectedElement] = useState<string | null>(null)
  const stageRef = useRef<any>(null)

  // 2D Editor Component
  const Editor2D = () => {
    return (
      <Stage
        ref={stageRef}
        width={window.innerWidth - 400} // Adjust for sidebar
        height={window.innerHeight - 200} // Adjust for toolbar and timeline
        className="bg-background-secondary border border-gray-700"
      >
        <Layer>
          {/* Grid */}
          <Grid />
          
          {/* Elements */}
          {elements.map((element) => (
            <Element2D
              key={element.id}
              element={element}
              isSelected={selectedElement === element.id}
              onSelect={() => setSelectedElement(element.id)}
              currentTime={currentTime}
            />
          ))}
        </Layer>
      </Stage>
    )
  }

  // 3D Editor Component
  const Editor3D = () => {
    return (
      <div className="w-full h-full">
        <Canvas
          camera={{ position: [0, 0, 5], fov: 75 }}
          className="bg-background-secondary border border-gray-700"
        >
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} />
          
          {/* 3D Elements */}
          {elements.map((element) => (
            <Element3D
              key={element.id}
              element={element}
              isSelected={selectedElement === element.id}
              onSelect={() => setSelectedElement(element.id)}
              currentTime={currentTime}
            />
          ))}
          
          <OrbitControls />
        </Canvas>
      </div>
    )
  }

  return (
    <div className="w-full h-full relative">
      {/* Mode indicator */}
      <div className="absolute top-4 left-4 z-10">
        <div className="bg-black/50 backdrop-blur-sm rounded-lg px-3 py-1 text-sm">
          {mode.toUpperCase()} Mode
        </div>
      </div>

      {/* Canvas */}
      <motion.div
        key={mode}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
        className="w-full h-full"
      >
        {mode === '2d' ? <Editor2D /> : <Editor3D />}
      </motion.div>

      {/* Overlay controls */}
      <div className="absolute top-4 right-4 z-10 flex gap-2">
        <button className="bg-black/50 backdrop-blur-sm rounded-lg p-2 text-white hover:bg-black/70 transition-colors">
          <span className="text-xs">Zoom</span>
        </button>
        <button className="bg-black/50 backdrop-blur-sm rounded-lg p-2 text-white hover:bg-black/70 transition-colors">
          <span className="text-xs">Fit</span>
        </button>
      </div>
    </div>
  )
}

// Grid component for 2D editor
function Grid() {
  const gridSize = 20
  const gridColor = '#333'
  
  return (
    <>
      {/* Vertical lines */}
      {Array.from({ length: 100 }, (_, i) => (
        <Rect
          key={`v-${i}`}
          x={i * gridSize}
          y={0}
          width={1}
          height={1000}
          fill={gridColor}
        />
      ))}
      
      {/* Horizontal lines */}
      {Array.from({ length: 100 }, (_, i) => (
        <Rect
          key={`h-${i}`}
          x={0}
          y={i * gridSize}
          width={1000}
          height={1}
          fill={gridColor}
        />
      ))}
    </>
  )
}

// 2D Element component
function Element2D({ element, isSelected, onSelect, currentTime }: any) {
  const getAnimatedProps = () => {
    // Calculate animated properties based on currentTime
    const keyframes = element.keyframes || []
    const currentKeyframe = keyframes.find((kf: any) => kf.time <= currentTime) || keyframes[0]
    const nextKeyframe = keyframes.find((kf: any) => kf.time > currentTime) || keyframes[keyframes.length - 1]
    
    if (!currentKeyframe || !nextKeyframe) return element
    
    const progress = (currentTime - currentKeyframe.time) / (nextKeyframe.time - currentKeyframe.time)
    
    return {
      x: currentKeyframe.x + (nextKeyframe.x - currentKeyframe.x) * progress,
      y: currentKeyframe.y + (nextKeyframe.y - currentKeyframe.y) * progress,
      scaleX: currentKeyframe.scaleX + (nextKeyframe.scaleX - currentKeyframe.scaleX) * progress,
      scaleY: currentKeyframe.scaleY + (nextKeyframe.scaleY - currentKeyframe.scaleY) * progress,
      rotation: currentKeyframe.rotation + (nextKeyframe.rotation - currentKeyframe.rotation) * progress,
      opacity: currentKeyframe.opacity + (nextKeyframe.opacity - currentKeyframe.opacity) * progress,
    }
  }

  const props = getAnimatedProps()

  return (
    <>
      {element.type === 'text' && (
        <Text
          {...props}
          text={element.text}
          fontSize={element.fontSize || 24}
          fill={element.color || '#ffffff'}
          fontFamily="Inter"
          draggable
          onClick={onSelect}
          stroke={isSelected ? '#00ffff' : 'transparent'}
          strokeWidth={isSelected ? 2 : 0}
        />
      )}
      
      {element.type === 'rectangle' && (
        <Rect
          {...props}
          width={element.width || 100}
          height={element.height || 100}
          fill={element.color || '#ffffff'}
          draggable
          onClick={onSelect}
          stroke={isSelected ? '#00ffff' : 'transparent'}
          strokeWidth={isSelected ? 2 : 0}
        />
      )}
      
      {element.type === 'circle' && (
        <Circle
          {...props}
          radius={element.radius || 50}
          fill={element.color || '#ffffff'}
          draggable
          onClick={onSelect}
          stroke={isSelected ? '#00ffff' : 'transparent'}
          strokeWidth={isSelected ? 2 : 0}
        />
      )}
    </>
  )
}

// 3D Element component
function Element3D({ element, isSelected, onSelect, currentTime }: any) {
  const getAnimatedProps = () => {
    const keyframes = element.keyframes || []
    const currentKeyframe = keyframes.find((kf: any) => kf.time <= currentTime) || keyframes[0]
    const nextKeyframe = keyframes.find((kf: any) => kf.time > currentTime) || keyframes[keyframes.length - 1]
    
    if (!currentKeyframe || !nextKeyframe) return element
    
    const progress = (currentTime - currentKeyframe.time) / (nextKeyframe.time - currentKeyframe.time)
    
    return {
      position: [
        currentKeyframe.x + (nextKeyframe.x - currentKeyframe.x) * progress,
        currentKeyframe.y + (nextKeyframe.y - currentKeyframe.y) * progress,
        currentKeyframe.z + (nextKeyframe.z - currentKeyframe.z) * progress,
      ],
      scale: [
        currentKeyframe.scaleX + (nextKeyframe.scaleX - currentKeyframe.scaleX) * progress,
        currentKeyframe.scaleY + (nextKeyframe.scaleY - currentKeyframe.scaleY) * progress,
        currentKeyframe.scaleZ + (nextKeyframe.scaleZ - currentKeyframe.scaleZ) * progress,
      ],
      rotation: [
        currentKeyframe.rotationX + (nextKeyframe.rotationX - currentKeyframe.rotationX) * progress,
        currentKeyframe.rotationY + (nextKeyframe.rotationY - currentKeyframe.rotationY) * progress,
        currentKeyframe.rotationZ + (nextKeyframe.rotationZ - currentKeyframe.rotationZ) * progress,
      ],
    }
  }

  const props = getAnimatedProps()

  return (
    <>
      {element.type === 'box' && (
        <Box
          {...props}
          args={[element.width || 1, element.height || 1, element.depth || 1]}
          onClick={onSelect}
        >
          <meshStandardMaterial 
            color={isSelected ? '#00ffff' : element.color || '#ffffff'} 
          />
        </Box>
      )}
      
      {element.type === 'sphere' && (
        <Sphere
          {...props}
          args={[element.radius || 0.5]}
          onClick={onSelect}
        >
          <meshStandardMaterial 
            color={isSelected ? '#00ffff' : element.color || '#ffffff'} 
          />
        </Sphere>
      )}
    </>
  )
}
