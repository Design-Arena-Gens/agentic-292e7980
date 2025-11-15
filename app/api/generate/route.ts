import { NextRequest, NextResponse } from 'next/server'
import { generateLesson } from '@/app/lib/ai'

export async function POST(request: NextRequest) {
  try {
    const formData = await request.json()

    // Validate required fields
    if (!formData.subject || !formData.topic || !formData.learningObjectives) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    const lessonPlan = await generateLesson(formData)

    return NextResponse.json(lessonPlan)
  } catch (error: any) {
    console.error('Error generating lesson:', error)
    return NextResponse.json(
      { error: error.message || 'Failed to generate lesson plan' },
      { status: 500 }
    )
  }
}
