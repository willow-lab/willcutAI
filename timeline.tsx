'use client'

import { useState } from 'react'
import { 
  Play, 
  Pause, 
  SkipBack, 
  SkipForward, 
  Volume2,
  Clock,
  Key
} from 'lucide-react'

interface TimelineProps {
  currentTime: number
  setCurrentTime: (time: number) => void
  duration: number
  setDuration: (duration: number) => void
}

export function Timeline({ currentTime, setCurrentTime, duration, setDuration }: TimelineProps) {
  const [isPlaying, setIsPlaying] = useState(false)
  const [keyframes] = useState([
    { time: 0, label: 'Start' },
    { time: 2, label: 'Fade In' },
    { time: 5, label: 'Scale Up' },
    { time: 8, label: 'Rotate' },
    { time: 12, label: 'Fade Out' },
    { time: 15, label: 'End' },
  ])

  const formatTime = (time: number) => {
    const minutes = Math.floor(time / 60)
    const seconds = Math.floor(time % 60)
    return `${minutes}:${seconds.toString().padStart(2, '0')}`
  }

  const handleTimelineClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const clickX = e.clientX - rect.left
    const percentage = clickX / rect.width
    const newTime = percentage * duration
    setCurrentTime(Math.max(0, Math.min(newTime, duration)))
  }

  return (
    <div className="h-32 bg-background-secondary border-t border-gray-800 flex flex-col">
      {/* Playback controls */}
      <div className="flex items-center justify-between px-4 py-2 border-b border-gray-800">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-700 transition-colors"
          >
            {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          </button>
          <button className="p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-700 transition-colors">
            <SkipBack className="w-4 h-4" />
          </button>
          <button className="p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-700 transition-colors">
            <SkipForward className="w-4 h-4" />
          </button>
        </div>

        <div className="flex items-center gap-4 text-sm text-gray-400">
          <div className="flex items-center gap-1">
            <Clock className="w-4 h-4" />
            <span>{formatTime(currentTime)} / {formatTime(duration)}</span>
          </div>
          <div className="flex items-center gap-1">
            <Volume2 className="w-4 h-4" />
            <input
              type="range"
              min="0"
              max="100"
              defaultValue="80"
              className="w-16"
            />
          </div>
        </div>
      </div>

      {/* Timeline */}
      <div className="flex-1 p-4">
        <div className="relative h-full">
          {/* Time markers */}
          <div className="absolute top-0 left-0 right-0 h-6 flex items-center">
            {Array.from({ length: Math.floor(duration) + 1 }, (_, i) => (
              <div
                key={i}
                className="flex-1 text-center text-xs text-gray-400 border-r border-gray-700"
              >
                {i}s
              </div>
            ))}
          </div>

          {/* Timeline track */}
          <div
            className="absolute top-8 left-0 right-0 h-8 bg-gray-800 rounded cursor-pointer"
            onClick={handleTimelineClick}
          >
            {/* Progress bar */}
            <div
              className="h-full bg-primary rounded transition-all duration-100"
              style={{ width: `${(currentTime / duration) * 100}%` }}
            />

            {/* Playhead */}
            <div
              className="absolute top-0 w-0.5 h-full bg-white shadow-lg"
              style={{ left: `${(currentTime / duration) * 100}%` }}
            />

            {/* Keyframes */}
            {keyframes.map((keyframe) => (
              <div
                key={keyframe.time}
                className="absolute top-0 w-3 h-3 bg-secondary rounded-full border-2 border-white transform -translate-x-1/2 -translate-y-1/2 cursor-pointer hover:scale-125 transition-transform"
                style={{ left: `${(keyframe.time / duration) * 100}%` }}
                title={keyframe.label}
              />
            ))}
          </div>

          {/* Keyframe labels */}
          <div className="absolute top-16 left-0 right-0 h-6">
            {keyframes.map((keyframe) => (
              <div
                key={keyframe.time}
                className="absolute text-xs text-gray-400 transform -translate-x-1/2"
                style={{ left: `${(keyframe.time / duration) * 100}%` }}
              >
                {keyframe.label}
              </div>
            ))}
          </div>

          {/* Layers timeline */}
          <div className="absolute top-24 left-0 right-0 h-12">
            <div className="flex items-center gap-2 mb-2">
              <Key className="w-4 h-4 text-gray-400" />
              <span className="text-xs text-gray-400">Layers</span>
            </div>
            
            {/* Layer tracks */}
            <div className="space-y-1">
              {['Text Layer', 'Rectangle', 'Circle'].map((layer, index) => (
                <div
                  key={layer}
                  className="h-6 bg-gray-800 rounded flex items-center px-2"
                >
                  <span className="text-xs text-gray-400 flex-1">{layer}</span>
                  {/* Layer keyframes would go here */}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
