'use client'

import { useState } from 'react'
import { Download, FileText, ClipboardList, BookOpen, MessageSquare } from 'lucide-react'
import type { LessonPlan } from '../types'

interface LessonOutputProps {
  lessonPlan: LessonPlan
}

export default function LessonOutput({ lessonPlan }: LessonOutputProps) {
  const [activeTab, setActiveTab] = useState<'lesson' | 'quiz' | 'notes' | 'feedback'>('lesson')

  const downloadAsText = (content: string, filename: string) => {
    const blob = new Blob([content], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = filename
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  const downloadAll = () => {
    let allContent = '=== LESSON PLAN ===\n\n' + lessonPlan.lessonPlan

    if (lessonPlan.quiz) {
      allContent += '\n\n\n=== ASSESSMENT/QUIZ ===\n\n' + lessonPlan.quiz
    }

    if (lessonPlan.studentNotes) {
      allContent += '\n\n\n=== STUDENT NOTES ===\n\n' + lessonPlan.studentNotes
    }

    if (lessonPlan.feedbackReport) {
      allContent += '\n\n\n=== FEEDBACK REPORT ===\n\n' + lessonPlan.feedbackReport
    }

    downloadAsText(allContent, 'complete-lesson-package.txt')
  }

  const tabs = [
    { id: 'lesson' as const, label: 'Lesson Plan', icon: <BookOpen className="h-4 w-4" />, content: lessonPlan.lessonPlan },
    { id: 'quiz' as const, label: 'Assessment', icon: <ClipboardList className="h-4 w-4" />, content: lessonPlan.quiz },
    { id: 'notes' as const, label: 'Student Notes', icon: <FileText className="h-4 w-4" />, content: lessonPlan.studentNotes },
    { id: 'feedback' as const, label: 'Feedback', icon: <MessageSquare className="h-4 w-4" />, content: lessonPlan.feedbackReport },
  ].filter(tab => tab.content)

  return (
    <div className="space-y-4">
      {/* Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-gray-200 pb-2">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 px-4 py-2 rounded-t-lg font-medium transition-colors ${
              activeTab === tab.id
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {tab.icon}
            {tab.label}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="bg-gray-50 rounded-lg p-6 max-h-[600px] overflow-y-auto">
        <pre className="whitespace-pre-wrap font-sans text-sm text-gray-800 leading-relaxed">
          {tabs.find(t => t.id === activeTab)?.content}
        </pre>
      </div>

      {/* Download Buttons */}
      <div className="flex gap-3">
        <button
          onClick={() => downloadAsText(tabs.find(t => t.id === activeTab)?.content || '', `${activeTab}.txt`)}
          className="flex-1 flex items-center justify-center gap-2 bg-blue-600 text-white font-medium py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Download className="h-4 w-4" />
          Download Current
        </button>
        <button
          onClick={downloadAll}
          className="flex-1 flex items-center justify-center gap-2 bg-purple-600 text-white font-medium py-2 px-4 rounded-lg hover:bg-purple-700 transition-colors"
        >
          <Download className="h-4 w-4" />
          Download All
        </button>
      </div>

      {/* Info */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <p className="text-sm text-blue-800">
          💡 <strong>Tip:</strong> You can edit this content in any text editor. Copy and paste into Word or Google Docs for formatting.
        </p>
      </div>
    </div>
  )
}
