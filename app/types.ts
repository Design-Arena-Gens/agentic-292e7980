export interface LessonFormData {
  subject: string
  topic: string
  gradeLevel: string
  duration: string
  learningObjectives: string
  curriculum: string
  includeQuiz: boolean
  includeNotes: boolean
  includeFeedback: boolean
}

export interface LessonPlan {
  lessonPlan: string
  quiz?: string
  studentNotes?: string
  feedbackReport?: string
}
