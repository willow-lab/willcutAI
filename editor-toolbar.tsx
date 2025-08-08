'use client'

import { 
  Square, 
  Circle, 
  Type, 
  Cube, 
  Globe, 
  MousePointer,
  Play,
  Pause,
  RotateCcw,
  Save,
  Download,
  Settings
} from 'lucide-react'
import { Button } from '@/components/ui/button'

interface EditorToolbarProps {
  editorMode: '2d' | '3d'
  setEditorMode: (mode: '2d' | '3d') => void
  selectedTool: string
  setSelectedTool: (tool: string) => void
}

export function EditorToolbar({ 
  editorMode, 
  setEditorMode, 
  selectedTool, 
  setSelectedTool 
}: EditorToolbarProps) {
  const tools2D = [
    { id: 'select', icon: MousePointer, label: 'Select' },
    { id: 'text', icon: Type, label: 'Text' },
    { id: 'rectangle', icon: Square, label: 'Rectangle' },
    { id: 'circle', icon: Circle, label: 'Circle' },
  ]

  const tools3D = [
    { id: 'select', icon: MousePointer, label: 'Select' },
    { id: 'box', icon: Cube, label: 'Box' },
    { id: 'sphere', icon: Globe, label: 'Sphere' },
  ]

  const tools = editorMode === '2d' ? tools2D : tools3D

  return (
    <div className="bg-background-secondary border-b border-gray-800 px-4 py-2 flex items-center justify-between">
      {/* Left side - Mode and Tools */}
      <div className="flex items-center gap-4">
        {/* Mode switcher */}
        <div className="flex bg-gray-800 rounded-lg p-1">
          <button
            onClick={() => setEditorMode('2d')}
            className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
              editorMode === '2d' 
                ? 'bg-primary text-black' 
                : 'text-gray-400 hover:text-white'
            }`}
          >
            2D
          </button>
          <button
            onClick={() => setEditorMode('3d')}
            className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
              editorMode === '3d' 
                ? 'bg-primary text-black' 
                : 'text-gray-400 hover:text-white'
            }`}
          >
            3D
          </button>
        </div>

        {/* Divider */}
        <div className="w-px h-6 bg-gray-700" />

        {/* Tools */}
        <div className="flex items-center gap-1">
          {tools.map((tool) => (
            <button
              key={tool.id}
              onClick={() => setSelectedTool(tool.id)}
              className={`p-2 rounded-md transition-colors ${
                selectedTool === tool.id
                  ? 'bg-primary text-black'
                  : 'text-gray-400 hover:text-white hover:bg-gray-700'
              }`}
              title={tool.label}
            >
              <tool.icon className="w-4 h-4" />
            </button>
          ))}
        </div>
      </div>

      {/* Center - Playback controls */}
      <div className="flex items-center gap-2">
        <button className="p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-700 transition-colors">
          <RotateCcw className="w-4 h-4" />
        </button>
        <button className="p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-700 transition-colors">
          <Play className="w-4 h-4" />
        </button>
        <button className="p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-700 transition-colors">
          <Pause className="w-4 h-4" />
        </button>
      </div>

      {/* Right side - Actions */}
      <div className="flex items-center gap-2">
        <Button variant="outline" size="sm" className="btn-secondary">
          <Save className="w-4 h-4 mr-2" />
          Save
        </Button>
        <Button variant="outline" size="sm" className="btn-secondary">
          <Download className="w-4 h-4 mr-2" />
          Export
        </Button>
        <button className="p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-700 transition-colors">
          <Settings className="w-4 h-4" />
        </button>
      </div>
    </div>
  )
}
