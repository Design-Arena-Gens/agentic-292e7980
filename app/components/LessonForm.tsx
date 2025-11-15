'use client'

import { useState } from 'react'
import type { LessonFormData } from '../types'

interface LessonFormProps {
  onSubmit: (data: LessonFormData) => void
  loading: boolean
}

export default function LessonForm({ onSubmit, loading }: LessonFormProps) {
  const [formData, setFormData] = useState<LessonFormData>({
    subject: '',
    topic: '',
    gradeLevel: 'JHS 1',
    duration: '40',
    learningObjectives: '',
    curriculum: 'Ghana',
    includeQuiz: true,
    includeNotes: true,
    includeFeedback: false,
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit(formData)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value
    }))
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Subject */}
      <div>
        <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">
          Subject *
        </label>
        <input
          type="text"
          id="subject"
          name="subject"
          required
          value={formData.subject}
          onChange={handleChange}
          placeholder="e.g., Mathematics, English, Science"
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
        />
      </div>

      {/* Topic */}
      <div>
        <label htmlFor="topic" className="block text-sm font-medium text-gray-700 mb-2">
          Topic *
        </label>
        <input
          type="text"
          id="topic"
          name="topic"
          required
          value={formData.topic}
          onChange={handleChange}
          placeholder="e.g., Quadratic Equations, Photosynthesis"
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
        />
      </div>

      {/* Grade Level & Duration */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label htmlFor="gradeLevel" className="block text-sm font-medium text-gray-700 mb-2">
            Grade Level *
          </label>
          <select
            id="gradeLevel"
            name="gradeLevel"
            required
            value={formData.gradeLevel}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
          >
            <option value="JHS 1">JHS 1</option>
            <option value="JHS 2">JHS 2</option>
            <option value="JHS 3">JHS 3</option>
            <option value="SHS 1">SHS 1</option>
            <option value="SHS 2">SHS 2</option>
            <option value="SHS 3">SHS 3</option>
          </select>
        </div>

        <div>
          <label htmlFor="duration" className="block text-sm font-medium text-gray-700 mb-2">
            Duration (minutes) *
          </label>
          <input
            type="number"
            id="duration"
            name="duration"
            required
            min="15"
            max="120"
            value={formData.duration}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
          />
        </div>
      </div>

      {/* Learning Objectives */}
      <div>
        <label htmlFor="learningObjectives" className="block text-sm font-medium text-gray-700 mb-2">
          Learning Objectives *
        </label>
        <textarea
          id="learningObjectives"
          name="learningObjectives"
          required
          rows={3}
          value={formData.learningObjectives}
          onChange={handleChange}
          placeholder="What should students learn? (e.g., Students will be able to solve quadratic equations using factorization)"
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none resize-none"
        />
      </div>

      {/* Curriculum */}
      <div>
        <label htmlFor="curriculum" className="block text-sm font-medium text-gray-700 mb-2">
          Curriculum Framework
        </label>
        <select
          id="curriculum"
          name="curriculum"
          value={formData.curriculum}
          onChange={handleChange}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
        >
          <option value="Ghana">Ghana Education Service (GES)</option>
          <option value="WAEC">WAEC Syllabus</option>
          <option value="Cambridge">Cambridge IGCSE</option>
        </select>
      </div>

      {/* Include Options */}
      <div className="space-y-3">
        <p className="text-sm font-medium text-gray-700">Include in Package:</p>

        <label className="flex items-center gap-3 cursor-pointer">
          <input
            type="checkbox"
            name="includeQuiz"
            checked={formData.includeQuiz}
            onChange={handleChange}
            className="w-5 h-5 text-blue-600 rounded focus:ring-2 focus:ring-blue-500"
          />
          <span className="text-sm text-gray-700">Assessment/Quiz (10 questions with answers)</span>
        </label>

        <label className="flex items-center gap-3 cursor-pointer">
          <input
            type="checkbox"
            name="includeNotes"
            checked={formData.includeNotes}
            onChange={handleChange}
            className="w-5 h-5 text-blue-600 rounded focus:ring-2 focus:ring-blue-500"
          />
          <span className="text-sm text-gray-700">Student Notes (Printable summary)</span>
        </label>

        <label className="flex items-center gap-3 cursor-pointer">
          <input
            type="checkbox"
            name="includeFeedback"
            checked={formData.includeFeedback}
            onChange={handleChange}
            className="w-5 h-5 text-blue-600 rounded focus:ring-2 focus:ring-blue-500"
          />
          <span className="text-sm text-gray-700">Feedback Report Template</span>
        </label>
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={loading}
        className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold py-3 px-6 rounded-lg hover:from-blue-700 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 shadow-lg hover:shadow-xl"
      >
        {loading ? 'Generating...' : 'Generate Lesson Plan'}
      </button>
    </form>
  )
}
