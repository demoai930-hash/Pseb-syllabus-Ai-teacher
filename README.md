# PSEB Smart Study AI

**Developed & Founded by Somesh Agnihotri**

A mobile-first, privacy-first, trilingual (**ਪੰਜਾਬੀ (Gurmukhi)**, **हिन्दी (Hindi)**, and **English**) AI study companion aligned with the **Punjab School Education Board (PSEB), Mohali** syllabus (`https://www.pseb.ac.in/`) for **Classes 1 to 12**.

## Key Features

- **Zero Personal Data & No Login**: No registration, no Firebase/Firestore database, no phone/email collection, and no cloud conversation storage. Chat remains strictly temporary in memory and clears on exit or **Clear Chat**.
- **Classes 1–12 & Streams**: Supports Primary (1–5), Middle (6–8), Secondary (9–10), and Senior Secondary (11–12) across Science (Medical & Non-Medical), Commerce, and Arts streams.
- **Trilingual UI & Tutoring**: Instant switching between Punjabi (Gurmukhi), Hindi, and English across menus, curriculum navigation, AI answers, and quizzes.
- **PSEB Smart Study AI – Your Personal Teacher**: Step-by-step tutoring for Maths, Science, Social Science, English, Punjabi & Hindi grammar, supporting typed questions and uploaded textbook images/PDFs.
- **Interactive MCQ Generator**: Generate 10, 20, 30, or 50 chapter-wise or topic-wise AI-generated practice MCQs with instant checking, explanations, and score summaries.
- **12 Study Tools**: Chapter Exercise Solver, Short & Long Q&A, Important Questions, Interactive Fill in the Blanks, True & False, Match the Following, Very Short Answers, Chapter Summaries, Revision Notes, Sample Question Papers, Practice Tests, and Grammar Exercises.
- **PWA & Capacitor Android Ready**: Installable Progressive Web App with offline UI caching and Capacitor Android APK build configuration.

## Environment Variables

Copy `.env.example` to `.env` and configure:

- `GEMINI_API_KEY`: Server-side Google Gemini API key (never exposed to browser code).
- `APP_URL`: Public application URL (optional, injected in deployment environments).

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Production Build & Start

```bash
npm run build
npm start
```

## Android APK Build (Capacitor)

1. Build the web bundle and add/sync the Android platform:

```bash
npm run build
npx cap add android
npx cap sync android
```

2. Build the Debug APK locally using Gradle or Android Studio:

```bash
cd android
./gradlew assembleDebug
```

The output APK is generated at `android/app/build/outputs/apk/debug/app-debug.apk`.

3. **GitHub Actions**: Pushing to `main` or triggering the **Build Android Debug APK** workflow manually in `.github/workflows/android-apk.yml` automatically builds and uploads the Debug APK as a downloadable artifact.

> **Note on Content Verification**: AI-generated practice questions, quizzes, and step-by-step explanations are intended for learning support. Always cross-verify final board exam answers against official PSEB textbooks published at [pseb.ac.in](https://www.pseb.ac.in/).
