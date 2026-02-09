# Chemistry Tutor

An interactive chemistry learning application for 6th-7th grade students using the Socratic method with AI-powered tutoring.

## Features

- **11 Curriculum Modules**: Complete chemistry course covering lab safety to real-world applications
- **Socratic Method**: AI tutor guides discovery through questions, not lectures
- **5 Question Types**: Multiple choice, fill-in-blank, matching, true/false, and open-ended questions
- **Progress Tracking**: Track concept mastery, streaks, and achievements
- **localStorage Persistence**: All progress saved in browser (no backend required)

## Tech Stack

- **Framework**: Next.js 14+ (App Router)
- **Styling**: Tailwind CSS + shadcn/ui
- **AI**: Claude AI via local CLI proxy (development)
- **Storage**: Browser localStorage

## Getting Started

### Prerequisites

- Node.js 18+ installed
- Claude Code CLI installed and authenticated

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## How It Works

### AI Integration (Development Mode)

During development, the app uses a proxy to communicate with the local Claude CLI:

- Next.js API route (`/app/api/chat/route.ts`) spawns `claude` CLI process
- Chat messages are formatted and sent to Claude
- Responses are streamed back to the client
- No API keys needed during development

### Module Structure

Each of the 11 modules includes:
- Learning objectives
- Topic coverage
- Interactive Socratic dialogue
- Embedded questions
- Progress tracking

### Curriculum Modules

1. Lab Safety & Scientific Method
2. What is Matter?
3. Atoms & Elements
4. The Periodic Table
5. States of Matter
6. Physical vs Chemical Changes
7. Mixtures & Solutions
8. Acids & Bases
9. Energy in Chemistry
10. Simple Chemical Reactions
11. Chemistry in the Real World

## Project Structure

```
chemistry-tutor/
├── app/
│   ├── layout.tsx              # Root layout with navigation
│   ├── page.tsx                # Dashboard/home page
│   ├── api/chat/route.ts       # Claude CLI proxy endpoint
│   ├── modules/
│   │   ├── page.tsx            # Module listing
│   │   └── [moduleId]/
│   │       ├── page.tsx        # Module overview
│   │       └── lesson/page.tsx # Interactive lesson
│   └── progress/page.tsx       # Progress overview
├── components/
│   ├── ui/                     # shadcn/ui components
│   ├── chat/                   # Chat interface components
│   ├── questions/              # Question type components
│   └── navigation.tsx          # Main navigation
├── lib/
│   ├── prompts/                # AI system prompts
│   ├── storage/                # localStorage utilities
│   └── utils.ts                # Utility functions
├── data/modules/               # Module content definitions
├── hooks/                      # React hooks
└── types/                      # TypeScript definitions
```

## Question Types

The AI can embed five types of questions in responses:

### 1. Multiple Choice
```json
{
  "type": "multiple-choice",
  "question": "What happens to water molecules when water boils?",
  "options": ["They disappear", "They move faster", ...],
  "correctAnswer": 1
}
```

### 2. Fill in the Blank
```json
{
  "type": "fill-in-blank",
  "question": "The chemical formula for water is ___.",
  "blanks": 1,
  "acceptableAnswers": [["H2O", "h2o"]]
}
```

### 3. True/False
```json
{
  "type": "true-false",
  "statement": "It's safe to taste chemicals in the lab.",
  "correctAnswer": false
}
```

### 4. Matching
```json
{
  "type": "matching",
  "question": "Match the terms with definitions",
  "pairs": [
    { "left": "Atom", "right": "Smallest unit of matter" }
  ]
}
```

### 5. Open-Ended
```json
{
  "type": "open-ended",
  "question": "Explain why scientists repeat experiments.",
  "rubric": "Should mention reliability and reducing errors"
}
```

## Development

### Build for Production

```bash
npm run build
```

### Start Production Server

```bash
npm start
```

### Lint Code

```bash
npm run lint
```

## Future Enhancements

- Direct Claude API integration for production
- User accounts and cloud storage
- More modules and advanced topics
- Achievement system with badges
- Parent/teacher dashboard
- Mobile app version

## License

MIT

## Contributing

Contributions are welcome! Please open an issue or submit a pull request.
