'use client'

import { useState } from 'react'
import { BookOpen, ClipboardList, FileText, Download, Sparkles, GraduationCap } from 'lucide-react'
import LessonForm from './components/LessonForm'
import LessonOutput from './components/LessonOutput'
import { generateLesson } from './lib/ai'
import type { LessonPlan } from './types'

export default function Home() {
  const [lessonPlan, setLessonPlan] = useState<LessonPlan | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleGenerateLesson = async (formData: any) => {
    setLoading(true)
    setError(null)
    setLessonPlan(null)

    try {
      const result = await generateLesson(formData)
      setLessonPlan(result)
    } catch (err: any) {
      setError(err.message || 'Failed to generate lesson plan. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Header */}
      <header className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-br from-blue-600 to-purple-600 p-3 rounded-xl">
              <GraduationCap className="h-8 w-8 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">EduSmart Assistant</h1>
              <p className="text-sm text-gray-600">AI-Powered Lesson Planning for Ghana SHS & JHS</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Features Banner */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <FeatureCard
            icon={<BookOpen className="h-6 w-6" />}
            title="Lesson Plans"
            description="Complete, structured lessons"
          />
          <FeatureCard
            icon={<ClipboardList className="h-6 w-6" />}
            title="Assessments"
            description="Quizzes & tests ready to use"
          />
          <FeatureCard
            icon={<FileText className="h-6 w-6" />}
            title="Student Notes"
            description="Clear, grade-appropriate notes"
          />
          <FeatureCard
            icon={<Sparkles className="h-6 w-6" />}
            title="AI-Powered"
            description="Curriculum-aligned content"
          />
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Form Section */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
              <Sparkles className="h-6 w-6 text-purple-600" />
              Create Lesson Plan
            </h2>
            <LessonForm onSubmit={handleGenerateLesson} loading={loading} />
          </div>

          {/* Output Section */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
              <FileText className="h-6 w-6 text-blue-600" />
              Generated Content
            </h2>

            {loading && (
              <div className="flex flex-col items-center justify-center py-16">
                <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mb-4"></div>
                <p className="text-gray-600">Generating your lesson plan...</p>
                <p className="text-sm text-gray-500 mt-2">This may take 30-60 seconds</p>
              </div>
            )}

            {error && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                <p className="text-red-800">{error}</p>
              </div>
            )}

            {lessonPlan && !loading && (
              <LessonOutput lessonPlan={lessonPlan} />
            )}

            {!lessonPlan && !loading && !error && (
              <div className="flex flex-col items-center justify-center py-16 text-gray-400">
                <FileText className="h-24 w-24 mb-4" />
                <p className="text-lg">Fill the form to generate your lesson plan</p>
              </div>
            )}
          </div>
        </div>

        {/* Info Section */}
        <div className="mt-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl shadow-lg p-8 text-white">
          <h3 className="text-2xl font-bold mb-4">Why EduSmart Assistant?</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <h4 className="font-semibold text-lg mb-2">⚡ Save 50% Time</h4>
              <p className="text-blue-100">Generate complete lesson packages in minutes, not hours</p>
            </div>
            <div>
              <h4 className="font-semibold text-lg mb-2">📚 Curriculum-Aligned</h4>
              <p className="text-blue-100">Based on Ghana SHS and JHS curriculum standards</p>
            </div>
            <div>
              <h4 className="font-semibold text-lg mb-2">🎯 Differentiated Learning</h4>
              <p className="text-blue-100">Automatically adapts to different grade levels and abilities</p>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white mt-16 py-8 border-t">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-gray-600">
          <p>© 2024 EduSmart Assistant. Empowering educators with AI technology.</p>
        </div>
      </footer>
    </div>
  )
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="bg-white rounded-lg shadow-md p-4 hover:shadow-lg transition-shadow">
      <div className="flex items-start gap-3">
        <div className="text-blue-600 mt-1">{icon}</div>
        <div>
          <h3 className="font-semibold text-gray-800 mb-1">{title}</h3>
          <p className="text-sm text-gray-600">{description}</p>
        </div>
      </div>
    </div>
  )
}
