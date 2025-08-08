'use client'

import { useState } from 'react'
import { AnimationEditor } from '@/components/editor/animation-editor'
import { EditorSidebar } from '@/components/editor/editor-sidebar'
import { EditorToolbar } from '@/components/editor/editor-toolbar'
import { Timeline } from '@/components/editor/timeline'

export default function EditorPage() {
  const [editorMode, setEditorMode] = useState<'2d' | '3d'>('2d')
  const [selectedTool, setSelectedTool] = useState<string>('select')
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(15)

  return (
    <div className="h-screen bg-background flex flex-col">
      {/* Toolbar */}
      <EditorToolbar 
        editorMode={editorMode}
        setEditorMode={setEditorMode}
        selectedTool={selectedTool}
        setSelectedTool={setSelectedTool}
      />

      <div className="flex-1 flex">
        {/* Sidebar */}
        <EditorSidebar 
          editorMode={editorMode}
          selectedTool={selectedTool}
        />

        {/* Main editor area */}
        <div className="flex-1 flex flex-col">
          {/* Canvas */}
          <div className="flex-1 relative">
            <AnimationEditor 
              mode={editorMode}
              selectedTool={selectedTool}
              currentTime={currentTime}
            />
          </div>

          {/* Timeline */}
          <Timeline 
            currentTime={currentTime}
            setCurrentTime={setCurrentTime}
            duration={duration}
            setDuration={setDuration}
          />
        </div>
      </div>
    </div>
  )
}
