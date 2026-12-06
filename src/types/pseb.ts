export type AppLanguage = 'pa' | 'hi' | 'en';

export type NavTab = 'dashboard' | 'chat' | 'mcq' | 'tools' | 'about';

export type ClassStage = 'primary' | 'middle' | 'secondary' | 'senior_secondary';

export type StreamId =
  | 'general'
  | 'science_non_med'
  | 'science_med'
  | 'commerce'
  | 'arts';

export type StudyToolType =
  | 'exercise_solver'
  | 'short_long_qa'
  | 'important_questions'
  | 'fill_blanks'
  | 'true_false'
  | 'match_following'
  | 'very_short_qa'
  | 'chapter_summary'
  | 'revision_notes'
  | 'sample_paper'
  | 'practice_test'
  | 'grammar_exercise';

export interface LocalizedText {
  en: string;
  pa: string;
  hi: string;
}

export interface PsebChapter {
  id: string;
  number: number;
  title: LocalizedText;
  exercises: string[];
}

export interface PsebSubject {
  id: string;
  name: LocalizedText;
  textbook: LocalizedText;
  chapters: PsebChapter[];
}

export interface PsebClassConfig {
  level: number;
  stage: ClassStage;
  streams: StreamId[];
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  attachmentName?: string;
  attachmentPreviewUrl?: string;
  timestamp: string;
}

export interface McqQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  difficulty: 'easy' | 'medium' | 'hard';
}

export interface FillBlankItem {
  sentence: string;
  answer: string;
  hint: string;
  explanation: string;
}

export interface TrueFalseItem {
  statement: string;
  isTrue: boolean;
  explanation: string;
}

export interface MatchFollowingItem {
  leftItem: string;
  rightMatch: string;
  explanation: string;
}
