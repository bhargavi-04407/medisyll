# **App Name**: MediLexica Inventra

## Core Features:

- Multilingual Course Selection: Allows users to select courses (MBBS, BAMS, BHMS, B.Pharm, M.Pharm, B.Sc Nursing) and their preferred language (English, Hindi, Kannada, Marathi) to view relevant syllabus content.
- Syllabus Viewer: Displays syllabus content in a structured format with year-wise tabs and subject cards. Users can access PDF links, reference tooltips, and text-to-speech summaries for each subject.
- Voice-Enabled Chatbot Assistant: A multilingual voice-enabled assistant trained on the syllabus corpus. Users can ask questions about the syllabus content and receive relevant explanations. The tool stores chat history in Firestore.
- Quiz Arena: Provides randomized MCQs per subject. It displays explanations after each question. Includes a points system with a leaderboard.
- Medical Avatar Q&A: Presents an animated, voice-enabled medical avatar that answers user questions, indicates answer accuracy, and supports multilingual TTS + STT.
- Chat History Storage: Stores chat interactions in Firestore for context retention.
- Course Material Storage: Stores syllabus PDFs, course metadata and quiz information

## Style Guidelines:

- Primary color: Deep blue (#2E5A88) to inspire trust, stability, and medical expertise.
- Background color: Light blue-gray (#E8F0FE) for a clean and calming feel.
- Accent color: Muted teal (#3EA8A4) for highlighting interactive elements.
- Headline font: 'Belleza', sans-serif. Body font: 'Alegreya', serif. 'Belleza' provides a stylish aesthetic, complemented by 'Alegreya' for readability.
- Note: currently only Google Fonts are supported.
- Use medical-themed icons for intuitive navigation. All icons should follow a consistent design style.
- Employ a modular and responsive layout. Prioritize key information with clear visual hierarchy and accessible font sizes.
- Subtle animations to acknowledge user interactions and improve overall UX without being distracting.