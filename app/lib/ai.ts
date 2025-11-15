import { GoogleGenerativeAI } from '@google/generative-ai'
import type { LessonFormData, LessonPlan } from '../types'
import { curriculumKnowledge } from './curriculum'

const genAI = new GoogleGenerativeAI(process.env.NEXT_PUBLIC_GOOGLE_AI_KEY || '')

export async function generateLesson(formData: LessonFormData): Promise<LessonPlan> {
  const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' })

  const lessonPlan: LessonPlan = {
    lessonPlan: '',
    quiz: undefined,
    studentNotes: undefined,
    feedbackReport: undefined,
  }

  // Generate main lesson plan
  const lessonPrompt = `You are an expert educational content creator for ${formData.curriculum} curriculum, specializing in ${formData.gradeLevel} level instruction.

Create a comprehensive, detailed lesson plan with the following specifications:

SUBJECT: ${formData.subject}
TOPIC: ${formData.topic}
GRADE LEVEL: ${formData.gradeLevel}
DURATION: ${formData.duration} minutes
LEARNING OBJECTIVES: ${formData.learningObjectives}
CURRICULUM: ${formData.curriculum}

CURRICULUM CONTEXT:
${curriculumKnowledge[formData.curriculum] || curriculumKnowledge['Ghana']}

REQUIREMENTS:
1. Use clear, age-appropriate language for ${formData.gradeLevel} students
2. Align content with ${formData.curriculum} curriculum standards
3. Include timing for each section (must total ${formData.duration} minutes)
4. Provide practical, classroom-ready activities
5. Include formative assessment strategies
6. Add differentiation strategies for varied learning abilities
7. Suggest teaching aids and resources

LESSON PLAN STRUCTURE:
1. Lesson Title and Overview
2. Learning Objectives (specific, measurable)
3. Required Materials and Resources
4. Prior Knowledge/Prerequisites
5. Introduction/Hook (5-10% of time)
6. Main Teaching Activity (60-70% of time)
   - Teacher-led instruction
   - Student activities
   - Guided practice
7. Consolidation/Practice (15-20% of time)
8. Conclusion/Summary (5-10% of time)
9. Assessment Methods
10. Differentiation Strategies
11. Extension Activities (for advanced learners)
12. Homework/Follow-up Activities
13. Teaching Tips and Notes

Make it detailed, practical, and immediately usable in a classroom setting.`

  const lessonResult = await model.generateContent(lessonPrompt)
  lessonPlan.lessonPlan = lessonResult.response.text()

  // Generate quiz if requested
  if (formData.includeQuiz) {
    const quizPrompt = `Create a comprehensive assessment/quiz for this lesson:

SUBJECT: ${formData.subject}
TOPIC: ${formData.topic}
GRADE LEVEL: ${formData.gradeLevel}
LEARNING OBJECTIVES: ${formData.learningObjectives}

Create 10 questions that:
1. Are appropriate for ${formData.gradeLevel} level
2. Test different cognitive levels (remember, understand, apply, analyze)
3. Include a variety of question types:
   - 5 Multiple Choice Questions (4 options each)
   - 3 Short Answer Questions
   - 2 Application/Problem-Solving Questions

For each question:
- Clearly state the question
- For MCQs: List all options (A, B, C, D)
- Provide the correct answer
- Include a brief explanation of why it's correct
- Indicate the cognitive level being tested

Format clearly with question numbers and sections.`

    const quizResult = await model.generateContent(quizPrompt)
    lessonPlan.quiz = quizResult.response.text()
  }

  // Generate student notes if requested
  if (formData.includeNotes) {
    const notesPrompt = `Create clear, concise student notes for this lesson:

SUBJECT: ${formData.subject}
TOPIC: ${formData.topic}
GRADE LEVEL: ${formData.gradeLevel}
LEARNING OBJECTIVES: ${formData.learningObjectives}

Create student-friendly notes that:
1. Use simple, clear language appropriate for ${formData.gradeLevel}
2. Include key definitions and concepts
3. Use bullet points and numbering for clarity
4. Include examples and illustrations (described in text)
5. Add memory aids or mnemonics where helpful
6. Highlight important points
7. Include summary section at the end
8. Add 5 practice questions for self-assessment

Make it printable and perfect for student revision. Maximum 2 pages when printed.`

    const notesResult = await model.generateContent(notesPrompt)
    lessonPlan.studentNotes = notesResult.response.text()
  }

  // Generate feedback report template if requested
  if (formData.includeFeedback) {
    const feedbackPrompt = `Create a feedback report template for assessing student performance on this lesson:

SUBJECT: ${formData.subject}
TOPIC: ${formData.topic}
GRADE LEVEL: ${formData.gradeLevel}
LEARNING OBJECTIVES: ${formData.learningObjectives}

Create a template that includes:
1. Student Information Section (name, class, date)
2. Assessment Criteria aligned with learning objectives
3. Performance Levels (Excellent, Good, Satisfactory, Needs Improvement)
4. Specific Skills Assessed (4-6 key skills from the lesson)
5. Rating Scale with descriptors
6. Strengths Section
7. Areas for Improvement Section
8. Recommendations for Next Steps
9. Teacher Comments Section
10. Parent/Guardian Signature Section

Make it professional, easy to fill out, and constructive in tone.`

    const feedbackResult = await model.generateContent(feedbackPrompt)
    lessonPlan.feedbackReport = feedbackResult.response.text()
  }

  return lessonPlan
}
