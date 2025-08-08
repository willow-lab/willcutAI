'use client'

import { useState } from 'react'
import { 
  Layers, 
  Settings, 
  Eye, 
  EyeOff, 
  Lock, 
  Unlock,
  Trash2,
  Copy,
  Palette,
  Type,
  Square,
  Circle,
  Cube,
  Globe
} from 'lucide-react'

interface EditorSidebarProps {
  editorMode: '2d' | '3d'
  selectedTool: string
}

export function EditorSidebar({ editorMode, selectedTool }: EditorSidebarProps) {
  const [activeTab, setActiveTab] = useState<'layers' | 'properties'>('layers')
  const [layers] = useState([
    { id: '1', name: 'Text Layer', type: 'text', visible: true, locked: false },
    { id: '2', name: 'Rectangle', type: 'rectangle', visible: true, locked: false },
    { id: '3', name: 'Circle', type: 'circle', visible: false, locked: true },
  ])

  const getToolIcon = (type: string) => {
    switch (type) {
      case 'text': return Type
      case 'rectangle': return Square
      case 'circle': return Circle
      case 'box': return Cube
      case 'sphere': return Globe
      default: return Square
    }
  }

  return (
    <div className="w-80 bg-background-secondary border-r border-gray-800 flex flex-col">
      {/* Tab navigation */}
      <div className="flex border-b border-gray-800">
        <button
          onClick={() => setActiveTab('layers')}
          className={`flex-1 px-4 py-3 text-sm font-medium transition-colors ${
            activeTab === 'layers'
              ? 'text-primary border-b-2 border-primary'
              : 'text-gray-400 hover:text-white'
          }`}
        >
          <Layers className="w-4 h-4 inline mr-2" />
          Layers
        </button>
        <button
          onClick={() => setActiveTab('properties')}
          className={`flex-1 px-4 py-3 text-sm font-medium transition-colors ${
            activeTab === 'properties'
              ? 'text-primary border-b-2 border-primary'
              : 'text-gray-400 hover:text-white'
          }`}
        >
          <Settings className="w-4 h-4 inline mr-2" />
          Properties
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto">
        {activeTab === 'layers' && (
          <div className="p-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-white">Layers</h3>
              <button className="text-primary hover:text-primary-dark text-sm">
                Add Layer
              </button>
            </div>

            <div className="space-y-2">
              {layers.map((layer) => {
                const Icon = getToolIcon(layer.type)
                return (
                  <div
                    key={layer.id}
                    className="flex items-center justify-between p-2 bg-gray-800 rounded-md hover:bg-gray-700 transition-colors"
                  >
                    <div className="flex items-center gap-2">
                      <Icon className="w-4 h-4 text-gray-400" />
                      <span className="text-sm text-white">{layer.name}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <button className="p-1 text-gray-400 hover:text-white transition-colors">
                        {layer.visible ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
                      </button>
                      <button className="p-1 text-gray-400 hover:text-white transition-colors">
                        {layer.locked ? <Lock className="w-3 h-3" /> : <Unlock className="w-3 h-3" />}
                      </button>
                      <button className="p-1 text-gray-400 hover:text-white transition-colors">
                        <Copy className="w-3 h-3" />
                      </button>
                      <button className="p-1 text-red-400 hover:text-red-300 transition-colors">
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        )}

        {activeTab === 'properties' && (
          <div className="p-4">
            <h3 className="text-sm font-semibold text-white mb-4">Properties</h3>
            
            {/* Selected tool properties */}
            <div className="space-y-4">
              <div>
                <label className="block text-xs text-gray-400 mb-2">Tool</label>
                <div className="flex items-center gap-2 p-2 bg-gray-800 rounded-md">
                  {(() => {
                    const Icon = getToolIcon(selectedTool)
                    return <Icon className="w-4 h-4 text-primary" />
                  })()}
                  <span className="text-sm text-white capitalize">{selectedTool}</span>
                </div>
              </div>

              {/* Color picker */}
              <div>
                <label className="block text-xs text-gray-400 mb-2">Color</label>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-primary rounded border border-gray-600" />
                  <input
                    type="text"
                    value="#00ffff"
                    className="flex-1 bg-gray-800 border border-gray-600 rounded px-2 py-1 text-sm text-white"
                  />
                </div>
              </div>

              {/* Size controls */}
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-xs text-gray-400 mb-1">Width</label>
                  <input
                    type="number"
                    value="100"
                    className="w-full bg-gray-800 border border-gray-600 rounded px-2 py-1 text-sm text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs text-gray-400 mb-1">Height</label>
                  <input
                    type="number"
                    value="100"
                    className="w-full bg-gray-800 border border-gray-600 rounded px-2 py-1 text-sm text-white"
                  />
                </div>
              </div>

              {/* Position controls */}
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-xs text-gray-400 mb-1">X</label>
                  <input
                    type="number"
                    value="0"
                    className="w-full bg-gray-800 border border-gray-600 rounded px-2 py-1 text-sm text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs text-gray-400 mb-1">Y</label>
                  <input
                    type="number"
                    value="0"
                    className="w-full bg-gray-800 border border-gray-600 rounded px-2 py-1 text-sm text-white"
                  />
                </div>
              </div>

              {/* Text properties (if text tool selected) */}
              {selectedTool === 'text' && (
                <div>
                  <label className="block text-xs text-gray-400 mb-2">Text</label>
                  <textarea
                    placeholder="Enter text..."
                    className="w-full bg-gray-800 border border-gray-600 rounded px-2 py-1 text-sm text-white resize-none"
                    rows={3}
                  />
                </div>
              )}

              {/* 3D properties */}
              {editorMode === '3d' && (
                <div>
                  <label className="block text-xs text-gray-400 mb-1">Z</label>
                  <input
                    type="number"
                    value="0"
                    className="w-full bg-gray-800 border border-gray-600 rounded px-2 py-1 text-sm text-white"
                  />
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
