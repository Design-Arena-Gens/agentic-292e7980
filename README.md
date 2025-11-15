# EduSmart Assistant

AI-Powered Lesson Plan and Assessment Generator for Ghana SHS and JHS educators.

## Features

- **Complete Lesson Plans**: Generate curriculum-aligned, ready-to-use lesson plans
- **Assessments & Quizzes**: Create 10-question tests with answers and explanations
- **Student Notes**: Generate printable, student-friendly study materials
- **Feedback Reports**: Professional assessment templates for student evaluation
- **Curriculum-Aligned**: Based on Ghana Education Service standards
- **Time-Saving**: Reduce lesson prep time by over 50%

## Quick Start

### 1. Get a Google AI API Key

1. Visit [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Sign in with your Google account
3. Click "Create API Key"
4. Copy your API key

### 2. Configure Environment

Create a `.env.local` file and add your API key:

```bash
NEXT_PUBLIC_GOOGLE_AI_KEY=your_api_key_here
```

### 3. Install & Run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## How to Use

1. **Fill the Form**: Enter subject, topic, grade level, duration, and learning objectives
2. **Generate Content**: Click "Generate Lesson Plan" and wait 30-60 seconds
3. **Review & Download**: Switch between tabs and download materials

## Technology Stack

- Next.js 14 + TypeScript
- Google Gemini 1.5 Flash
- Tailwind CSS

## License

MIT License
