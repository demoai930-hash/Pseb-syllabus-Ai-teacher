import { AppLanguage, StudyToolType } from '../types/pseb';

export interface UiStrings {
  appName: string;
  tagline: string;
  navDashboard: string;
  navChat: string;
  navMcq: string;
  navTools: string;
  navAbout: string;
  askTeacherCta: string;
  installApp: string;
  installOnIos: string;
  offlineBanner: string;
  languageLabel: string;
  privacyNotice: string;
  officialBoardLabel: string;
  officialWebsiteLabel: string;
  visitOfficialSite: string;
  academicSession: string;
  selectYourClass: string;
  selectStream: string;
  selectSubject: string;
  selectTextbook: string;
  selectChapter: string;
  selectExercise: string;
  customTopicLabel: string;
  customTopicPlaceholder: string;
  stagePrimary: string;
  stageMiddle: string;
  stageSecondary: string;
  stageSenior: string;
  streamGeneral: string;
  streamScienceNonMed: string;
  streamScienceMed: string;
  streamCommerce: string;
  streamArts: string;
  classLabel: string;
  dashboardHeading: string;
  dashboardSubheading: string;
  quickLaunchTitle: string;
  curriculumContextTitle: string;
  aiDisclaimer: string;
  aiPracticeLabel: string;
  chatbotTitle: string;
  chatbotSubtitle: string;
  chatbotPlaceholder: string;
  sendMessage: string;
  clearChat: string;
  chatClearedToast: string;
  uploadImageOrPdf: string;
  removeFile: string;
  thinkingMessage: string;
  temporaryChatNote: string;
  samplePromptsTitle: string;
  mcqTitle: string;
  mcqSubtitle: string;
  mcqScopeChapter: string;
  mcqScopeTopic: string;
  mcqTopicPlaceholder: string;
  mcqCountLabel: string;
  generateMcqBtn: string;
  generatingMcq: string;
  questionLabel: string;
  checkAnswer: string;
  nextQuestion: string;
  prevQuestion: string;
  finishQuiz: string;
  retakeQuiz: string;
  quizScoreTitle: string;
  correctLabel: string;
  incorrectLabel: string;
  unansweredLabel: string;
  explanationLabel: string;
  toolsTitle: string;
  toolsSubtitle: string;
  generateToolBtn: string;
  generatingTool: string;
  customQuestionLabel: string;
  customQuestionPlaceholder: string;
  uploadExerciseHint: string;
  revealAnswer: string;
  hideAnswer: string;
  checkAnswersBtn: string;
  resetPracticeBtn: string;
  aboutTitle: string;
  aboutMission: string;
  developerSectionTitle: string;
  founderExactCredit: string;
  developerBio: string;
  boardComplianceTitle: string;
  boardComplianceDesc: string;
  privacyArchitectureTitle: string;
  privacyArchitectureDesc: string;
  androidAppTitle: string;
  androidAppDesc: string;
  footerDisclaimer: string;
  toolNames: Record<StudyToolType, { title: string; desc: string }>;
}

export const UI_TRANSLATIONS: Record<AppLanguage, UiStrings> = {
  en: {
    appName: 'PSEB Smart Study AI',
    tagline: 'Punjab School Education Board Learning Companion for Classes 1 to 12',
    navDashboard: 'Dashboard',
    navChat: 'AI Teacher',
    navMcq: 'MCQ Quiz',
    navTools: 'Study Tools',
    navAbout: 'About',
    askTeacherCta: 'Ask AI Teacher',
    installApp: 'Install App',
    installOnIos: 'Install on iOS',
    offlineBanner: 'Offline Mode — Cached interface active. Connect to internet for AI tutoring.',
    languageLabel: 'Medium / Language',
    privacyNotice: 'No login required · Zero personal data stored · Temporary session chat',
    officialBoardLabel: 'Punjab School Education Board (PSEB), Mohali',
    officialWebsiteLabel: 'Official Syllabus & Textbooks',
    visitOfficialSite: 'Visit pseb.ac.in',
    academicSession: 'Academic Session',
    selectYourClass: 'Select Your Class (1–12)',
    selectStream: 'Select Stream',
    selectSubject: 'Select Subject',
    selectTextbook: 'PSEB Textbook',
    selectChapter: 'Select Chapter',
    selectExercise: 'Exercise / Section',
    customTopicLabel: 'Specific Topic or Question (Optional)',
    customTopicPlaceholder: 'Type a topic, e.g. Quadratic Equations, Photosynthesis, Muhavare...',
    stagePrimary: 'Primary (1–5)',
    stageMiddle: 'Middle (6–8)',
    stageSecondary: 'Secondary (9–10)',
    stageSenior: 'Senior Secondary (11–12)',
    streamGeneral: 'General / Compulsory',
    streamScienceNonMed: 'Science (Non-Medical)',
    streamScienceMed: 'Science (Medical)',
    streamCommerce: 'Commerce',
    streamArts: 'Arts (Humanities)',
    classLabel: 'Class',
    dashboardHeading: 'Learn smarter in Punjabi, Hindi & English',
    dashboardSubheading:
      'Choose your PSEB class, textbook, and chapter below to unlock step-by-step AI tutoring, interactive MCQ quizzes, grammar practice, revision notes, and model papers.',
    quickLaunchTitle: 'Study Workspace & Quick Tools',
    curriculumContextTitle: 'Current PSEB Syllabus Selection',
    aiDisclaimer:
      'AI-Generated Practice & Tutoring — Always verify final board exam answers against official PSEB textbooks at pseb.ac.in.',
    aiPracticeLabel: 'AI-Generated Practice',
    chatbotTitle: 'PSEB Smart Study AI – Your Personal Teacher',
    chatbotSubtitle:
      'Ask doubts from any PSEB Class 1–12 subject or upload a photo/PDF of a textbook question for step-by-step teaching.',
    chatbotPlaceholder: 'Type your question, maths problem, or grammar doubt...',
    sendMessage: 'Send',
    clearChat: 'Clear Chat',
    chatClearedToast: 'Conversation cleared from memory.',
    uploadImageOrPdf: 'Upload Photo / PDF',
    removeFile: 'Remove file',
    thinkingMessage: 'Your Personal Teacher is preparing a step-by-step explanation...',
    temporaryChatNote:
      'Temporary private chat: cleared automatically when you exit or click Clear Chat.',
    samplePromptsTitle: 'Try asking your AI Teacher',
    mcqTitle: 'PSEB Interactive MCQ Generator',
    mcqSubtitle:
      'Generate 10, 20, 30, or 50 chapter-wise or topic-wise practice MCQs with instant grading and explanations.',
    mcqScopeChapter: 'Chapter-wise MCQs',
    mcqScopeTopic: 'Topic-wise MCQs',
    mcqTopicPlaceholder: 'Enter topic (e.g. Ohm’s Law, Mughal Empire, Active-Passive Voice)',
    mcqCountLabel: 'Number of Questions',
    generateMcqBtn: 'Generate Practice Quiz',
    generatingMcq: 'Generating PSEB-aligned practice MCQs...',
    questionLabel: 'Question',
    checkAnswer: 'Check',
    nextQuestion: 'Next',
    prevQuestion: 'Previous',
    finishQuiz: 'Finish & Score Quiz',
    retakeQuiz: 'Retake Quiz',
    quizScoreTitle: 'Quiz Result Summary',
    correctLabel: 'Correct',
    incorrectLabel: 'Incorrect',
    unansweredLabel: 'Unanswered',
    explanationLabel: 'Explanation',
    toolsTitle: 'PSEB Study Tools & Exam Preparation',
    toolsSubtitle:
      'Select any study tool below to generate structured notes, solved exercises, interactive tests, or sample papers.',
    generateToolBtn: 'Generate Study Material',
    generatingTool: 'Preparing study material...',
    customQuestionLabel: 'Paste Textbook Question or Upload Question Photo / PDF',
    customQuestionPlaceholder:
      'If your textbook exercise question is not preloaded, type or paste the exact question here, or upload a photo/PDF of the page.',
    uploadExerciseHint:
      'No invented textbook answers: upload a clear photo/PDF or type your question statement for a step-by-step AI Tutor walkthrough.',
    revealAnswer: 'Show Answer',
    hideAnswer: 'Hide Answer',
    checkAnswersBtn: 'Check My Answers',
    resetPracticeBtn: 'Reset',
    aboutTitle: 'About PSEB Smart Study AI',
    aboutMission:
      'Built to empower Punjab School Education Board students across rural and urban Punjab with free, accessible, step-by-step AI tutoring in Punjabi (Gurmukhi), Hindi, and English—with zero login barriers and complete privacy.',
    developerSectionTitle: 'Developer & Founder Profile',
    founderExactCredit: 'Developed & Founded by Somesh Agnihotri',
    developerBio:
      'Educator, builder, and technologist committed to making quality bilingual and trilingual study support available to every PSEB student from Class 1 to Class 12.',
    boardComplianceTitle: 'Official PSEB Syllabus Alignment',
    boardComplianceDesc:
      'Curriculum structure follows Punjab School Education Board (Mohali) guidelines across Primary, Middle, Secondary, and Senior Secondary (Science, Commerce, Arts) streams. Unverified AI practice items are always clearly labeled.',
    privacyArchitectureTitle: 'Zero-Data Student Privacy',
    privacyArchitectureDesc:
      'No accounts, no login walls, no personal details collected, and no cloud conversation storage. Every chat session stays temporary in your device memory until you exit or clear it.',
    androidAppTitle: 'Installable PWA & Android Ready',
    androidAppDesc:
      'Works seamlessly on Android smartphones, tablets, and desktops with Progressive Web App installation and Capacitor Android project configuration.',
    footerDisclaimer:
      'Aligned with PSEB (Mohali) syllabus topics. AI-generated practice content is for study support; verify official textbooks at pseb.ac.in.',
    toolNames: {
      exercise_solver: {
        title: 'Chapter Exercise Solver',
        desc: 'Step-by-step solutions from typed questions or uploaded textbook photos/PDFs',
      },
      short_long_qa: {
        title: 'Short & Long Q&A',
        desc: '2–3 mark short answers & 5–6 mark detailed board exam answers',
      },
      important_questions: {
        title: 'Important Questions',
        desc: 'High-priority chapter questions with exam tips',
      },
      fill_blanks: {
        title: 'Fill in the Blanks',
        desc: 'Interactive blank-filling practice with hints & self-check',
      },
      true_false: {
        title: 'True & False',
        desc: 'Interactive concept verification statements with reasoning',
      },
      match_following: {
        title: 'Match the Following',
        desc: 'Interactive column matching practice for key terms',
      },
      very_short_qa: {
        title: 'Very Short Answers',
        desc: '1-mark rapid-fire definitions & factual questions',
      },
      chapter_summary: {
        title: 'Chapter Summary',
        desc: 'Clear chapter overview, key concepts & real-life examples',
      },
      revision_notes: {
        title: 'Revision Notes',
        desc: 'Concise bullet points, formulas & comparison tables',
      },
      sample_paper: {
        title: 'Sample Question Paper',
        desc: 'Full PSEB-pattern model paper with marking scheme',
      },
      practice_test: {
        title: 'Practice Test',
        desc: 'Mixed objective & subjective self-test with answer key',
      },
      grammar_exercise: {
        title: 'Grammar Exercises',
        desc: 'Punjabi, Hindi & English grammar rules with practice sets',
      },
    },
  },
  pa: {
    appName: 'PSEB Smart Study AI',
    tagline: 'ਪੰਜਾਬ ਸਕੂਲ ਸਿੱਖਿਆ ਬੋਰਡ (ਜਮਾਤ 1 ਤੋਂ 12) ਲਈ AI ਅਧਿਐਨ ਸਾਥੀ',
    navDashboard: 'ਡੈਸ਼ਬੋਰਡ',
    navChat: 'AI ਅਧਿਆਪਕ',
    navMcq: 'MCQ ਕਵਿਜ਼',
    navTools: 'ਅਧਿਐਨ ਟੂਲ',
    navAbout: 'ਜਾਣਕਾਰੀ',
    askTeacherCta: 'AI ਅਧਿਆਪਕ ਨੂੰ ਪੁੱਛੋ',
    installApp: 'ਐਪ ਇੰਸਟਾਲ ਕਰੋ',
    installOnIos: 'iOS ਤੇ ਇੰਸਟਾਲ ਕਰੋ',
    offlineBanner: 'ਆਫ਼ਲਾਈਨ ਮੋਡ — AI ਮਦਦ ਲਈ ਇੰਟਰਨੈੱਟ ਨਾਲ ਜੁੜੋ।',
    languageLabel: 'ਭਾਸ਼ਾ / ਮਾਧਿਅਮ',
    privacyNotice: 'ਕੋਈ ਲੌਗਿਨ ਨਹੀਂ · ਕੋਈ ਨਿੱਜੀ ਡਾਟਾ ਨਹੀਂ · ਅਸਥਾਈ ਚੈਟ',
    officialBoardLabel: 'ਪੰਜਾਬ ਸਕੂਲ ਸਿੱਖਿਆ ਬੋਰਡ (PSEB), ਮੋਹਾਲੀ',
    officialWebsiteLabel: 'ਅਧਿਕਾਰਤ ਸਿਲੇਬਸ ਅਤੇ ਪਾਠ-ਪੁਸਤਕਾਂ',
    visitOfficialSite: 'pseb.ac.in ਵੇਖੋ',
    academicSession: 'ਅਕਾਦਮਿਕ ਸੈਸ਼ਨ',
    selectYourClass: 'ਆਪਣੀ ਜਮਾਤ ਚੁਣੋ (1–12)',
    selectStream: 'ਸਟ੍ਰੀਮ ਚੁਣੋ',
    selectSubject: 'ਵਿਸ਼ਾ ਚੁਣੋ',
    selectTextbook: 'PSEB ਪਾਠ-ਪੁਸਤਕ',
    selectChapter: 'ਅਧਿਆਇ ਚੁਣੋ',
    selectExercise: 'ਅਭਿਆਸ / ਭਾਗ',
    customTopicLabel: 'ਖਾਸ ਵਿਸ਼ਾ ਜਾਂ ਸਵਾਲ (ਵਿਕਲਪਿਕ)',
    customTopicPlaceholder: 'ਜਿਵੇਂ: ਦੋ-ਘਾਤੀ ਸਮੀਕਰਨਾਂ, ਪ੍ਰਕਾਸ਼ ਸੰਸ਼ਲੇਸ਼ਣ, ਮੁਹਾਵਰੇ...',
    stagePrimary: 'ਪ੍ਰਾਇਮਰੀ (1–5)',
    stageMiddle: 'ਮਿਡਲ (6–8)',
    stageSecondary: 'ਸੈਕੰਡਰੀ (9–10)',
    stageSenior: 'ਸੀਨੀਅਰ ਸੈਕੰਡਰੀ (11–12)',
    streamGeneral: 'ਆਮ / ਲਾਜ਼ਮੀ',
    streamScienceNonMed: 'ਸਾਇੰਸ (ਨਾਨ-ਮੈਡੀਕਲ)',
    streamScienceMed: 'ਸਾਇੰਸ (ਮੈਡੀਕਲ)',
    streamCommerce: 'ਕਾਮਰਸ',
    streamArts: 'ਆਰਟਸ (ਹਿਊਮੈਨਿਟੀਜ਼)',
    classLabel: 'ਜਮਾਤ',
    dashboardHeading: 'ਪੰਜਾਬੀ, ਹਿੰਦੀ ਅਤੇ ਅੰਗਰੇਜ਼ੀ ਵਿੱਚ ਸਮਝਦਾਰੀ ਨਾਲ ਪੜ੍ਹੋ',
    dashboardSubheading:
      'ਕਦਮ-ਦਰ-ਕਦਮ AI ਅਧਿਆਪਕ, MCQ ਕਵਿਜ਼, ਵਿਆਕਰਣ ਅਭਿਆਸ, ਰਿਵੀਜ਼ਨ ਨੋਟਸ ਅਤੇ ਮਾਡਲ ਪੇਪਰਾਂ ਲਈ ਆਪਣੀ PSEB ਜਮਾਤ, ਕਿਤਾਬ ਅਤੇ ਅਧਿਆਇ ਚੁਣੋ।',
    quickLaunchTitle: 'ਅਧਿਐਨ ਟੂਲ ਅਤੇ ਤੁਰੰਤ ਸ਼ੁਰੂਆਤ',
    curriculumContextTitle: 'ਮੌਜੂਦਾ PSEB ਸਿਲੇਬਸ ਚੋਣ',
    aiDisclaimer:
      'AI ਦੁਆਰਾ ਤਿਆਰ ਅਭਿਆਸ ਸਮੱਗਰੀ — ਅੰਤਿਮ ਪ੍ਰੀਖਿਆ ਦੇ ਜਵਾਬਾਂ ਦੀ ਪੁਸ਼ਟੀ pseb.ac.in ਤੇ ਅਧਿਕਾਰਤ PSEB ਕਿਤਾਬਾਂ ਨਾਲ ਜ਼ਰੂਰ ਕਰੋ।',
    aiPracticeLabel: 'AI-ਤਿਆਰ ਅਭਿਆਸ',
    chatbotTitle: 'PSEB Smart Study AI – ਤੁਹਾਡਾ ਨਿੱਜੀ ਅਧਿਆਪਕ',
    chatbotSubtitle:
      'ਜਮਾਤ 1–12 ਦੇ ਕਿਸੇ ਵੀ ਵਿਸ਼ੇ ਦਾ ਸਵਾਲ ਪੁੱਛੋ ਜਾਂ ਪਾਠ-ਪੁਸਤਕ ਦੇ ਸਵਾਲ ਦੀ ਫ਼ੋਟੋ/PDF ਅੱਪਲੋਡ ਕਰੋ।',
    chatbotPlaceholder: 'ਆਪਣਾ ਸਵਾਲ, ਗਣਿਤ ਦੀ ਰਕਮ, ਜਾਂ ਵਿਆਕਰਣ ਦਾ ਸ਼ੱਕ ਲਿਖੋ...',
    sendMessage: 'ਭੇਜੋ',
    clearChat: 'ਚੈਟ ਸਾਫ਼ ਕਰੋ',
    chatClearedToast: 'ਚੈਟ ਮੈਮੋਰੀ ਵਿੱਚੋਂ ਸਾਫ਼ ਕਰ ਦਿੱਤੀ ਗਈ ਹੈ।',
    uploadImageOrPdf: 'ਫ਼ੋਟੋ / PDF ਅੱਪਲੋਡ',
    removeFile: 'ਫ਼ਾਈਲ ਹਟਾਓ',
    thinkingMessage: 'ਤੁਹਾਡਾ ਨਿੱਜੀ ਅਧਿਆਪਕ ਕਦਮ-ਦਰ-ਕਦਮ ਜਵਾਬ ਤਿਆਰ ਕਰ ਰਿਹਾ ਹੈ...',
    temporaryChatNote: 'ਅਸਥਾਈ ਨਿੱਜੀ ਚੈਟ: ਬਾਹਰ ਨਿਕਲਣ ਜਾਂ Clear Chat ਦਬਾਉਣ ਤੇ ਆਪਣੇ ਆਪ ਹਟ ਜਾਂਦੀ ਹੈ।',
    samplePromptsTitle: 'ਆਪਣੇ AI ਅਧਿਆਪਕ ਨੂੰ ਇਹ ਪੁੱਛ ਕੇ ਵੇਖੋ',
    mcqTitle: 'PSEB ਇੰਟਰਐਕਟਿਵ MCQ ਜਨਰੇਟਰ',
    mcqSubtitle:
      'ਅਧਿਆਇ ਜਾਂ ਵਿਸ਼ੇ ਅਨੁਸਾਰ 10, 20, 30 ਜਾਂ 50 ਅਭਿਆਸ MCQ ਤੁਰੰਤ ਨਤੀਜੇ ਅਤੇ ਵਿਆਖਿਆ ਸਮੇਤ ਬਣਾਓ।',
    mcqScopeChapter: 'ਅਧਿਆਇ ਅਨੁਸਾਰ MCQ',
    mcqScopeTopic: 'ਵਿਸ਼ੇ ਅਨੁਸਾਰ MCQ',
    mcqTopicPlaceholder: 'ਵਿਸ਼ਾ ਲਿਖੋ (ਜਿਵੇਂ: ਓਹਮ ਦਾ ਨਿਯਮ, ਮੁਗ਼ਲ ਸਾਮਰਾਜ, ਕਾਲ)',
    mcqCountLabel: 'ਸਵਾਲਾਂ ਦੀ ਗਿਣਤੀ',
    generateMcqBtn: 'ਅਭਿਆਸ ਕਵਿਜ਼ ਬਣਾਓ',
    generatingMcq: 'PSEB ਸਿਲੇਬਸ ਅਨੁਸਾਰ MCQ ਤਿਆਰ ਹੋ ਰਹੇ ਹਨ...',
    questionLabel: 'ਸਵਾਲ',
    checkAnswer: 'ਜਾਂਚੋ',
    nextQuestion: 'ਅਗਲਾ',
    prevQuestion: 'ਪਿਛਲਾ',
    finishQuiz: 'ਕਵਿਜ਼ ਪੂਰਾ ਕਰੋ ਅਤੇ ਨਤੀਜਾ ਵੇਖੋ',
    retakeQuiz: 'ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ',
    quizScoreTitle: 'ਕਵਿਜ਼ ਨਤੀਜਾ ਸਾਰ',
    correctLabel: 'ਸਹੀ',
    incorrectLabel: 'ਗ਼ਲਤ',
    unansweredLabel: 'ਬਿਨਾਂ ਜਵਾਬ',
    explanationLabel: 'ਵਿਆਖਿਆ',
    toolsTitle: 'PSEB ਅਧਿਐਨ ਟੂਲ ਅਤੇ ਪ੍ਰੀਖਿਆ ਤਿਆਰੀ',
    toolsSubtitle:
      'ਨੋਟਸ, ਅਭਿਆਸ ਹੱਲ, ਇੰਟਰਐਕਟਿਵ ਟੈਸਟ ਜਾਂ ਮਾਡਲ ਪ੍ਰਸ਼ਨ-ਪੱਤਰ ਤਿਆਰ ਕਰਨ ਲਈ ਹੇਠਾਂ ਕੋਈ ਵੀ ਟੂਲ ਚੁਣੋ।',
    generateToolBtn: 'ਅਧਿਐਨ ਸਮੱਗਰੀ ਤਿਆਰ ਕਰੋ',
    generatingTool: 'ਅਧਿਐਨ ਸਮੱਗਰੀ ਤਿਆਰ ਹੋ ਰਹੀ ਹੈ...',
    customQuestionLabel: 'ਪਾਠ-ਪੁਸਤਕ ਦਾ ਸਵਾਲ ਲਿਖੋ ਜਾਂ ਫ਼ੋਟੋ / PDF ਅੱਪਲੋਡ ਕਰੋ',
    customQuestionPlaceholder:
      'ਜੇ ਅਭਿਆਸ ਦਾ ਸਵਾਲ ਪਹਿਲਾਂ ਤੋਂ ਦਰਜ ਨਹੀਂ ਹੈ, ਤਾਂ ਸਵਾਲ ਇੱਥੇ ਲਿਖੋ ਜਾਂ ਸਫ਼ੇ ਦੀ ਫ਼ੋਟੋ/PDF ਅੱਪਲੋਡ ਕਰੋ।',
    uploadExerciseHint:
      'ਕੋਈ ਮਨਘੜਤ ਜਵਾਬ ਨਹੀਂ: ਕਦਮ-ਦਰ-ਕਦਮ AI ਹੱਲ ਲਈ ਫ਼ੋਟੋ/PDF ਅੱਪਲੋਡ ਕਰੋ ਜਾਂ ਸਵਾਲ ਲਿਖੋ।',
    revealAnswer: 'ਜਵਾਬ ਵੇਖੋ',
    hideAnswer: 'ਜਵਾਬ ਲੁਕਾਓ',
    checkAnswersBtn: 'ਮੇਰੇ ਜਵਾਬ ਜਾਂਚੋ',
    resetPracticeBtn: 'ਰੀਸੈੱਟ',
    aboutTitle: 'PSEB Smart Study AI ਬਾਰੇ',
    aboutMission:
      'ਪੰਜਾਬ ਦੇ ਪਿੰਡਾਂ ਅਤੇ ਸ਼ਹਿਰਾਂ ਦੇ ਵਿਦਿਆਰਥੀਆਂ ਨੂੰ ਬਿਨਾਂ ਕਿਸੇ ਲੌਗਿਨ ਜਾਂ ਨਿੱਜੀ ਡਾਟਾ ਦੇ ਪੰਜਾਬੀ, ਹਿੰਦੀ ਅਤੇ ਅੰਗਰੇਜ਼ੀ ਵਿੱਚ ਮੁਫ਼ਤ ਅਤੇ ਸਪਸ਼ਟ AI ਸਿੱਖਿਆ ਮਦਦ ਪ੍ਰਦਾਨ ਕਰਨ ਲਈ ਤਿਆਰ ਕੀਤਾ ਗਿਆ।',
    developerSectionTitle: 'ਡਿਵੈਲਪਰ ਅਤੇ ਸੰਸਥਾਪਕ ਜਾਣਕਾਰੀ',
    founderExactCredit: 'Developed & Founded by Somesh Agnihotri',
    developerBio:
      'ਸਿੱਖਿਅਕ ਅਤੇ ਤਕਨਾਲੋਜੀ ਨਿਰਮਾਤਾ ਜੋ ਜਮਾਤ 1 ਤੋਂ 12 ਤੱਕ ਦੇ ਹਰ PSEB ਵਿਦਿਆਰਥੀ ਲਈ ਤਿੰਨ ਭਾਸ਼ਾਵਾਂ ਵਿੱਚ ਮਿਆਰੀ ਪੜ੍ਹਾਈ ਮਦਦ ਉਪਲਬਧ ਕਰਵਾਉਣ ਲਈ ਸਮਰਪਿਤ ਹਨ।',
    boardComplianceTitle: 'ਅਧਿਕਾਰਤ PSEB ਸਿਲੇਬਸ ਅਨੁਸਾਰ',
    boardComplianceDesc:
      'ਪ੍ਰਾਇਮਰੀ, ਮਿਡਲ, ਸੈਕੰਡਰੀ ਅਤੇ ਸੀਨੀਅਰ ਸੈਕੰਡਰੀ (ਸਾਇੰਸ, ਕਾਮਰਸ, ਆਰਟਸ) ਲਈ PSEB ਮੋਹਾਲੀ ਦੇ ਢਾਂਚੇ ਅਨੁਸਾਰ। AI ਅਭਿਆਸ ਸਮੱਗਰੀ ਨੂੰ ਹਮੇਸ਼ਾ ਸਪਸ਼ਟ ਤੌਰ ਤੇ ਦਰਸਾਇਆ ਜਾਂਦਾ ਹੈ।',
    privacyArchitectureTitle: 'ਜ਼ੀਰੋ-ਡਾਟਾ ਵਿਦਿਆਰਥੀ ਗੁਪਤਤਾ',
    privacyArchitectureDesc:
      'ਕੋਈ ਖਾਤਾ ਨਹੀਂ, ਕੋਈ ਲੌਗਿਨ ਨਹੀਂ, ਕੋਈ ਫ਼ੋਨ ਜਾਂ ਈਮੇਲ ਨਹੀਂ। ਤੁਹਾਡੀ ਚੈਟ ਸਿਰਫ਼ ਤੁਹਾਡੀ ਡਿਵਾਈਸ ਦੀ ਅਸਥਾਈ ਮੈਮੋਰੀ ਵਿੱਚ ਰਹਿੰਦੀ ਹੈ।',
    androidAppTitle: 'ਇੰਸਟਾਲਯੋਗ PWA ਅਤੇ Android ਤਿਆਰ',
    androidAppDesc:
      'Android ਫ਼ੋਨਾਂ, ਟੈਬਲੇਟਾਂ ਅਤੇ ਡੈਸਕਟਾਪ ਤੇ PWA ਅਤੇ Capacitor Android ਸੰਰਚਨਾ ਨਾਲ ਸੁਚਾਰੂ ਢੰਗ ਨਾਲ ਕੰਮ ਕਰਦਾ ਹੈ।',
    footerDisclaimer:
      'PSEB (ਮੋਹਾਲੀ) ਸਿਲੇਬਸ ਵਿਸ਼ਿਆਂ ਅਨੁਸਾਰ। ਅਧਿਕਾਰਤ ਕਿਤਾਬਾਂ ਲਈ pseb.ac.in ਵੇਖੋ।',
    toolNames: {
      exercise_solver: {
        title: 'ਅਧਿਆਇ ਅਭਿਆਸ ਹੱਲ',
        desc: 'ਲਿਖੇ ਸਵਾਲਾਂ ਜਾਂ ਅੱਪਲੋਡ ਕੀਤੀ ਫ਼ੋਟੋ/PDF ਤੋਂ ਕਦਮ-ਦਰ-ਕਦਮ ਹੱਲ',
      },
      short_long_qa: {
        title: 'ਛੋਟੇ ਅਤੇ ਵੱਡੇ ਪ੍ਰਸ਼ਨ-ਉੱਤਰ',
        desc: '2–3 ਅੰਕਾਂ ਵਾਲੇ ਛੋਟੇ ਅਤੇ 5–6 ਅੰਕਾਂ ਵਾਲੇ ਵਿਸਤ੍ਰਿਤ ਉੱਤਰ',
      },
      important_questions: {
        title: 'ਮਹੱਤਵਪੂਰਨ ਪ੍ਰਸ਼ਨ',
        desc: 'ਪ੍ਰੀਖਿਆ ਪੱਖੋਂ ਖਾਸ ਸਵਾਲ ਅਤੇ ਤਿਆਰੀ ਨੁਕਤੇ',
      },
      fill_blanks: {
        title: 'ਖਾਲੀ ਥਾਵਾਂ ਭਰੋ',
        desc: 'ਸੰਕੇਤਾਂ ਅਤੇ ਸਵੈ-ਜਾਂਚ ਸਮੇਤ ਇੰਟਰਐਕਟਿਵ ਅਭਿਆਸ',
      },
      true_false: {
        title: 'ਸਹੀ ਅਤੇ ਗ਼ਲਤ',
        desc: 'ਕਾਰਨ ਸਮੇਤ ਸਹੀ/ਗ਼ਲਤ ਇੰਟਰਐਕਟਿਵ ਅਭਿਆਸ',
      },
      match_following: {
        title: 'ਮਿਲਾਨ ਕਰੋ',
        desc: 'ਮੁੱਖ ਸ਼ਬਦਾਂ ਅਤੇ ਅਰਥਾਂ ਦਾ ਇੰਟਰਐਕਟਿਵ ਮਿਲਾਨ',
      },
      very_short_qa: {
        title: 'ਬਹੁਤ ਛੋਟੇ ਉੱਤਰ',
        desc: '1-ਅੰਕ ਵਾਲੇ ਤੁਰੰਤ ਪ੍ਰਸ਼ਨ ਅਤੇ ਪਰਿਭਾਸ਼ਾਵਾਂ',
      },
      chapter_summary: {
        title: 'ਅਧਿਆਇ ਸਾਰ',
        desc: 'ਅਧਿਆਇ ਦੀ ਸਰਲ ਵਿਆਖਿਆ ਅਤੇ ਮੁੱਖ ਨੁਕਤੇ',
      },
      revision_notes: {
        title: 'ਰਿਵੀਜ਼ਨ ਨੋਟਸ',
        desc: 'ਤੇਜ਼ ਦੁਹਰਾਈ ਲਈ ਨੁਕਤੇ, ਸੂਤਰ ਅਤੇ ਸਾਰਣੀਆਂ',
      },
      sample_paper: {
        title: 'ਨਮੂਨਾ ਪ੍ਰਸ਼ਨ ਪੱਤਰ',
        desc: 'ਅੰਕ ਵੰਡ ਸਮੇਤ PSEB ਪੈਟਰਨ ਅਭਿਆਸ ਪੇਪਰ',
      },
      practice_test: {
        title: 'ਅਭਿਆਸ ਟੈਸਟ',
        desc: 'ਉੱਤਰ ਕੁੰਜੀ ਸਮੇਤ 30-ਮਿੰਟ ਦਾ ਸਵੈ-ਟੈਸਟ',
      },
      grammar_exercise: {
        title: 'ਵਿਆਕਰਣ ਅਭਿਆਸ',
        desc: 'ਪੰਜਾਬੀ, ਹਿੰਦੀ ਅਤੇ ਅੰਗਰੇਜ਼ੀ ਵਿਆਕਰਣ ਨਿਯਮ ਅਤੇ ਅਭਿਆਸ',
      },
    },
  },
  hi: {
    appName: 'PSEB Smart Study AI',
    tagline: 'पंजाब स्कूल शिक्षा बोर्ड (कक्षा 1 से 12) के लिए AI अध्ययन साथी',
    navDashboard: 'डैशबोर्ड',
    navChat: 'AI शिक्षक',
    navMcq: 'MCQ क्विज़',
    navTools: 'अध्ययन टूल्स',
    navAbout: 'परिचय',
    askTeacherCta: 'AI शिक्षक से पूछें',
    installApp: 'ऐप इंस्टॉल करें',
    installOnIos: 'iOS पर इंस्टॉल करें',
    offlineBanner: 'ऑफ़लाइन मोड — AI सहायता के लिए इंटरनेट से जुड़ें।',
    languageLabel: 'भाषा / माध्यम',
    privacyNotice: 'कोई लॉगिन नहीं · कोई व्यक्तिगत डेटा नहीं · अस्थायी चैट',
    officialBoardLabel: 'पंजाब स्कूल शिक्षा बोर्ड (PSEB), मोहाली',
    officialWebsiteLabel: 'आधिकारिक पाठ्यक्रम और पुस्तकें',
    visitOfficialSite: 'pseb.ac.in देखें',
    academicSession: 'शैक्षणिक सत्र',
    selectYourClass: 'अपनी कक्षा चुनें (1–12)',
    selectStream: 'स्ट्रीम चुनें',
    selectSubject: 'विषय चुनें',
    selectTextbook: 'PSEB पाठ्यपुस्तक',
    selectChapter: 'अध्याय चुनें',
    selectExercise: 'अभ्यास / भाग',
    customTopicLabel: 'विशेष विषय या प्रश्न (वैकल्पिक)',
    customTopicPlaceholder: 'जैसे: द्विघात समीकरण, प्रकाश संश्लेषण, मुहावरे...',
    stagePrimary: 'प्राथमिक (1–5)',
    stageMiddle: 'मिडिल (6–8)',
    stageSecondary: 'माध्यमिक (9–10)',
    stageSenior: 'उच्च माध्यमिक (11–12)',
    streamGeneral: 'सामान्य / अनिवार्य',
    streamScienceNonMed: 'विज्ञान (नॉन-मेडिकल)',
    streamScienceMed: 'विज्ञान (मेडिकल)',
    streamCommerce: 'वाणिज्य (कॉमर्स)',
    streamArts: 'कला (आर्ट्स)',
    classLabel: 'कक्षा',
    dashboardHeading: 'पंजाबी, हिन्दी और अंग्रेज़ी में समझदारी से पढ़ें',
    dashboardSubheading:
      'चरण-दर-चरण AI शिक्षण, MCQ क्विज़, व्याकरण अभ्यास, रिवीज़न नोट्स और मॉडल पेपर के लिए अपनी PSEB कक्षा, पुस्तक और अध्याय चुनें।',
    quickLaunchTitle: 'अध्ययन टूल्स और त्वरित शुरुआत',
    curriculumContextTitle: 'वर्तमान PSEB पाठ्यक्रम चयन',
    aiDisclaimer:
      'AI-निर्मित अभ्यास सामग्री — अंतिम परीक्षा के उत्तरों की पुष्टि हमेशा pseb.ac.in पर आधिकारिक PSEB पुस्तकों से करें।',
    aiPracticeLabel: 'AI-निर्मित अभ्यास',
    chatbotTitle: 'PSEB Smart Study AI – आपका व्यक्तिगत शिक्षक',
    chatbotSubtitle:
      'कक्षा 1–12 के किसी भी विषय का प्रश्न पूछें या पाठ्यपुस्तक के प्रश्न की फ़ोटो/PDF अपलोड करें।',
    chatbotPlaceholder: 'अपना प्रश्न, गणित की समस्या, या व्याकरण की शंका लिखें...',
    sendMessage: 'भेजें',
    clearChat: 'चैट साफ़ करें',
    chatClearedToast: 'चैट मेमोरी से साफ़ कर दी गई है।',
    uploadImageOrPdf: 'फ़ोटो / PDF अपलोड',
    removeFile: 'फ़ाइल हटाएँ',
    thinkingMessage: 'आपका व्यक्तिगत शिक्षक चरण-दर-चरण उत्तर तैयार कर रहा है...',
    temporaryChatNote: 'अस्थायी निजी चैट: बाहर निकलने या Clear Chat दबाने पर अपने आप हट जाती है।',
    samplePromptsTitle: 'अपने AI शिक्षक से यह पूछकर देखें',
    mcqTitle: 'PSEB इंटरैक्टिव MCQ जनरेटर',
    mcqSubtitle:
      'अध्याय या विषय के अनुसार 10, 20, 30 या 50 अभ्यास MCQ तुरंत स्कोर और व्याख्या सहित बनाएँ।',
    mcqScopeChapter: 'अध्याय के अनुसार MCQ',
    mcqScopeTopic: 'विषय के अनुसार MCQ',
    mcqTopicPlaceholder: 'विषय लिखें (जैसे: ओम का नियम, मुगल साम्राज्य, काल)',
    mcqCountLabel: 'प्रश्नों की संख्या',
    generateMcqBtn: 'अभ्यास क्विज़ बनाएँ',
    generatingMcq: 'PSEB पाठ्यक्रम के अनुसार MCQ तैयार हो रहे हैं...',
    questionLabel: 'प्रश्न',
    checkAnswer: 'जाँचें',
    nextQuestion: 'अगला',
    prevQuestion: 'पिछला',
    finishQuiz: 'क्विज़ पूरा करें और परिणाम देखें',
    retakeQuiz: 'पुनः प्रयास करें',
    quizScoreTitle: 'क्विज़ परिणाम सारांश',
    correctLabel: 'सही',
    incorrectLabel: 'गलत',
    unansweredLabel: 'बिना उत्तर',
    explanationLabel: 'व्याख्या',
    toolsTitle: 'PSEB अध्ययन टूल्स और परीक्षा तैयारी',
    toolsSubtitle:
      'नोट्स, अभ्यास हल, इंटरैक्टिव टेस्ट या मॉडल प्रश्न-पत्र तैयार करने के लिए नीचे कोई भी टूल चुनें।',
    generateToolBtn: 'अध्ययन सामग्री तैयार करें',
    generatingTool: 'अध्ययन सामग्री तैयार हो रही है...',
    customQuestionLabel: 'पाठ्यपुस्तक का प्रश्न लिखें या फ़ोटो / PDF अपलोड करें',
    customQuestionPlaceholder:
      'यदि अभ्यास प्रश्न पहले से दर्ज नहीं है, तो प्रश्न यहाँ लिखें या पृष्ठ की फ़ोटो/PDF अपलोड करें।',
    uploadExerciseHint:
      'कोई मनगढ़ंत उत्तर नहीं: चरण-दर-चरण AI हल के लिए फ़ोटो/PDF अपलोड करें या प्रश्न लिखें।',
    revealAnswer: 'उत्तर देखें',
    hideAnswer: 'उत्तर छिपाएँ',
    checkAnswersBtn: 'मेरे उत्तर जाँचें',
    resetPracticeBtn: 'रीसेट',
    aboutTitle: 'PSEB Smart Study AI के बारे में',
    aboutMission:
      'पंजाब के ग्रामीण और शहरी छात्रों को बिना किसी लॉगिन या व्यक्तिगत डेटा संग्रह के पंजाबी, हिन्दी और अंग्रेज़ी में निःशुल्क, सरल AI शिक्षण सहायता प्रदान करने के लिए निर्मित।',
    developerSectionTitle: 'डेवलपर और संस्थापक परिचय',
    founderExactCredit: 'Developed & Founded by Somesh Agnihotri',
    developerBio:
      'शिक्षक और प्रौद्योगिकी निर्माता जो कक्षा 1 से 12 तक के प्रत्येक PSEB विद्यार्थी के लिए तीन भाषाओं में गुणवत्तापूर्ण अध्ययन सहायता उपलब्ध कराने के लिए समर्पित हैं।',
    boardComplianceTitle: 'आधिकारिक PSEB पाठ्यक्रम अनुरूप',
    boardComplianceDesc:
      'प्राथमिक, मिडिल, माध्यमिक और उच्च माध्यमिक (विज्ञान, वाणिज्य, कला) के लिए PSEB मोहाली ढाँचे के अनुसार। AI अभ्यास सामग्री को हमेशा स्पष्ट रूप से चिह्नित किया जाता है।',
    privacyArchitectureTitle: 'जीरो-डेटा छात्र गोपनीयता',
    privacyArchitectureDesc:
      'कोई खाता नहीं, कोई लॉगिन नहीं, कोई फ़ोन या ईमेल नहीं। आपकी बातचीत केवल आपकी डिवाइस की अस्थायी मेमोरी में रहती है।',
    androidAppTitle: 'इंस्टॉल योग्य PWA और Android तैयार',
    androidAppDesc:
      'Android फ़ोन, टैबलेट और डेस्कटॉप पर PWA और Capacitor Android कॉन्फ़िगरेशन के साथ सुचारू रूप से चलता है।',
    footerDisclaimer:
      'PSEB (मोहाली) पाठ्यक्रम विषयों के अनुरूप। आधिकारिक पुस्तकों के लिए pseb.ac.in देखें।',
    toolNames: {
      exercise_solver: {
        title: 'अध्याय अभ्यास हल',
        desc: 'लिखे प्रश्नों या अपलोड की गई फ़ोटो/PDF से चरण-दर-चरण हल',
      },
      short_long_qa: {
        title: 'लघु एवं दीर्घ प्रश्न-उत्तर',
        desc: '2–3 अंक वाले लघु और 5–6 अंक वाले विस्तृत बोर्ड उत्तर',
      },
      important_questions: {
        title: 'महत्वपूर्ण प्रश्न',
        desc: 'परीक्षा की दृष्टि से प्रमुख प्रश्न और तैयारी टिप्स',
      },
      fill_blanks: {
        title: 'रिक्त स्थान भरें',
        desc: 'संकेत और स्व-जाँच सहित इंटरैक्टिव अभ्यास',
      },
      true_false: {
        title: 'सही और गलत',
        desc: 'कारण सहित सत्य/असत्य इंटरैक्टिव अभ्यास',
      },
      match_following: {
        title: 'सही मिलान करें',
        desc: 'प्रमुख शब्दों और अर्थों का इंटरैक्टिव मिलान',
      },
      very_short_qa: {
        title: 'अति लघु उत्तर',
        desc: '1-अंक वाले त्वरित प्रश्न और परिभाषाएँ',
      },
      chapter_summary: {
        title: 'अध्याय सारांश',
        desc: 'अध्याय का सरल सार और मुख्य अवधारणाएँ',
      },
      revision_notes: {
        title: 'रिवीज़न नोट्स',
        desc: 'त्वरित दोहराई के लिए बिंदु, सूत्र और तालिकाएँ',
      },
      sample_paper: {
        title: 'मॉडल प्रश्न पत्र',
        desc: 'अंक विभाजन सहित PSEB पैटर्न सैंपल पेपर',
      },
      practice_test: {
        title: 'अभ्यास टेस्ट',
        desc: 'उत्तर कुंजी सहित 30-मिनट का स्व-परीक्षण',
      },
      grammar_exercise: {
        title: 'व्याकरण अभ्यास',
        desc: 'पंजाबी, हिन्दी और अंग्रेज़ी व्याकरण नियम और अभ्यास',
      },
    },
  },
};
