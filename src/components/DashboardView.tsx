import React from 'react';
import {
  ArrowRight,
  BookCheck,
  Bot,
  Camera,
  CheckSquare,
  ExternalLink,
  FileSpreadsheet,
  FileText,
  Languages,
  ListChecks,
  NotebookPen,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { UiStrings } from '../data/translations';
import { AppLanguage, NavTab, PsebChapter, PsebSubject, StreamId, StudyToolType } from '../types/pseb';
import { SyllabusSelector } from './SyllabusSelector';

export const FOUNDER_PHOTO_PATH =
  '/assets/aistudio/Screenshot_2026-12-06-12-25-06-204_com.miui.gallery-edit_75df2dab.jpg';

interface DashboardViewProps {
  language: AppLanguage;
  onLanguageChange: (lang: AppLanguage) => void;
  t: UiStrings;
  session: string;
  onSessionChange: (session: string) => void;
  classLevel: number;
  onClassChange: (level: number) => void;
  stream: StreamId;
  onStreamChange: (stream: StreamId) => void;
  subjects: PsebSubject[];
  selectedSubjectId: string;
  onSubjectChange: (subjectId: string) => void;
  selectedChapterId: string;
  onChapterChange: (chapterId: string) => void;
  selectedExercise: string;
  onExerciseChange: (ex: string) => void;
  customTopic: string;
  onCustomTopicChange: (topic: string) => void;
  onNavigateTab: (tab: NavTab) => void;
  onOpenStudyTool: (tool: StudyToolType) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  language,
  onLanguageChange,
  t,
  session,
  onSessionChange,
  classLevel,
  onClassChange,
  stream,
  onStreamChange,
  subjects,
  selectedSubjectId,
  onSubjectChange,
  selectedChapterId,
  onChapterChange,
  selectedExercise,
  onExerciseChange,
  customTopic,
  onCustomTopicChange,
  onNavigateTab,
  onOpenStudyTool,
}) => {
  const activeSubject = subjects.find((s) => s.id === selectedSubjectId) ?? subjects[0];
  const activeChapter: PsebChapter | undefined =
    activeSubject?.chapters.find((c) => c.id === selectedChapterId) ?? activeSubject?.chapters[0];

  const languageButtons: Array<{ code: AppLanguage; label: string; native: string }> = [
    { code: 'pa', label: 'ਪੰਜਾਬੀ', native: 'Gurmukhi' },
    { code: 'hi', label: 'हिन्दी', native: 'Devanagari' },
    { code: 'en', label: 'English', native: 'English' },
  ];

  const quickActions: Array<{
    title: string;
    desc: string;
    icon: React.ReactNode;
    onClick: () => void;
    accent?: boolean;
  }> = [
    {
      title: t.chatbotTitle.split('–')[0].trim(),
      desc: t.chatbotSubtitle,
      icon: <Bot className="h-5 w-5" />,
      onClick: () => onNavigateTab('chat'),
      accent: true,
    },
    {
      title: t.toolNames.exercise_solver.title,
      desc: t.toolNames.exercise_solver.desc,
      icon: <Camera className="h-5 w-5" />,
      onClick: () => onOpenStudyTool('exercise_solver'),
    },
    {
      title: t.mcqTitle,
      desc: t.mcqSubtitle,
      icon: <CheckSquare className="h-5 w-5" />,
      onClick: () => onNavigateTab('mcq'),
    },
    {
      title: t.toolNames.short_long_qa.title,
      desc: t.toolNames.short_long_qa.desc,
      icon: <BookCheck className="h-5 w-5" />,
      onClick: () => onOpenStudyTool('short_long_qa'),
    },
    {
      title: t.toolNames.important_questions.title,
      desc: t.toolNames.important_questions.desc,
      icon: <Sparkles className="h-5 w-5" />,
      onClick: () => onOpenStudyTool('important_questions'),
    },
    {
      title: t.toolNames.revision_notes.title,
      desc: t.toolNames.revision_notes.desc,
      icon: <NotebookPen className="h-5 w-5" />,
      onClick: () => onOpenStudyTool('revision_notes'),
    },
    {
      title: t.toolNames.sample_paper.title,
      desc: t.toolNames.sample_paper.desc,
      icon: <FileSpreadsheet className="h-5 w-5" />,
      onClick: () => onOpenStudyTool('sample_paper'),
    },
    {
      title: t.toolNames.grammar_exercise.title,
      desc: t.toolNames.grammar_exercise.desc,
      icon: <FileText className="h-5 w-5" />,
      onClick: () => onOpenStudyTool('grammar_exercise'),
    },
    {
      title: t.toolNames.fill_blanks.title,
      desc: t.toolNames.fill_blanks.desc,
      icon: <ListChecks className="h-5 w-5" />,
      onClick: () => onOpenStudyTool('fill_blanks'),
    },
  ];

  return (
    <div className="space-y-8">
      {/* Hero Banner with Prominent Trilingual Language Selector */}
      <section className="rounded-3xl border border-blue-100 bg-gradient-to-br from-white via-blue-50/50 to-blue-100/40 p-6 sm:p-8 lg:p-10">
        <div className="grid items-stretch gap-8 lg:grid-cols-12">
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-blue-800">
                <span>{t.officialBoardLabel}</span>
                <span aria-hidden="true">·</span>
                <span>
                  {t.classLabel} 1–12
                </span>
                <span aria-hidden="true">·</span>
                <a
                  href="https://www.pseb.ac.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold underline decoration-blue-300 underline-offset-2 hover:text-blue-900"
                >
                  <span>pseb.ac.in</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>

              <h1 className="mt-3 text-balance text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl lg:text-4xl">
                {t.dashboardHeading}
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
                {t.dashboardSubheading}
              </p>
            </div>

            {/* Home Screen Language Switcher */}
            <div className="mt-6">
              <div className="mb-2 flex items-center gap-2 text-xs font-semibold text-slate-700">
                <Languages className="h-4 w-4 text-blue-700" />
                <span>{t.languageLabel}</span>
              </div>
              <div className="inline-flex flex-wrap gap-2 rounded-2xl border border-slate-200 bg-white p-1.5 shadow-xs">
                {languageButtons.map((btn) => {
                  const isActive = language === btn.code;
                  return (
                    <button
                      key={btn.code}
                      type="button"
                      onClick={() => onLanguageChange(btn.code)}
                      className={`min-h-[44px] rounded-xl px-4 py-2 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
                        isActive
                          ? 'bg-blue-700 text-white shadow-xs'
                          : 'text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      {btn.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-5 flex items-center gap-2 text-xs text-slate-500">
              <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-700" />
              <span>{t.privacyNotice}</span>
            </div>
          </div>

          {/* Active Context Summary & Primary CTA */}
          <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 lg:col-span-5">
            <div>
              <p className="text-xs font-semibold text-blue-700">{t.curriculumContextTitle}</p>
              <div className="mt-3 space-y-2.5 border-b border-slate-100 pb-4 text-sm">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-slate-500">{t.classLabel}</span>
                  <span className="font-bold text-slate-900 tabular-nums">
                    {t.classLabel} {classLevel}
                  </span>
                </div>
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-slate-500">{t.selectSubject}</span>
                  <span className="text-right font-semibold text-slate-900">
                    {activeSubject?.name[language]}
                  </span>
                </div>
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-slate-500">{t.selectChapter}</span>
                  <span className="max-w-[220px] truncate text-right font-medium text-slate-800">
                    {activeChapter ? `${activeChapter.number}. ${activeChapter.title[language]}` : '—'}
                  </span>
                </div>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-slate-500">{t.aiDisclaimer}</p>
            </div>

            <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
              <button
                type="button"
                onClick={() => onNavigateTab('chat')}
                className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-xl bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-800"
              >
                <Bot className="h-4 w-4" />
                <span>{t.askTeacherCta}</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigateTab('mcq')}
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50"
              >
                <CheckSquare className="h-4 w-4 text-blue-700" />
                <span>{t.navMcq}</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Class 1-12, Stream, Subject & Chapter Selector */}
      <SyllabusSelector
        language={language}
        t={t}
        session={session}
        onSessionChange={onSessionChange}
        classLevel={classLevel}
        onClassChange={onClassChange}
        stream={stream}
        onStreamChange={onStreamChange}
        subjects={subjects}
        selectedSubjectId={selectedSubjectId}
        onSubjectChange={onSubjectChange}
        selectedChapterId={selectedChapterId}
        onChapterChange={onChapterChange}
        selectedExercise={selectedExercise}
        onExerciseChange={onExerciseChange}
        customTopic={customTopic}
        onCustomTopicChange={onCustomTopicChange}
      />

      {/* Quick Study Tools Grid */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-xl font-bold text-slate-900">{t.quickLaunchTitle}</h2>
          <button
            type="button"
            onClick={() => onNavigateTab('tools')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:text-blue-800"
          >
            <span>{t.navTools}</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {quickActions.map((card, idx) => (
            <button
              key={idx}
              type="button"
              onClick={card.onClick}
              className={`group flex flex-col justify-between rounded-2xl border p-5 text-left transition-colors ${
                card.accent
                  ? 'border-blue-200 bg-blue-700 text-white hover:bg-blue-800'
                  : 'border-slate-200 bg-white text-slate-900 hover:border-blue-300 hover:bg-blue-50/30'
              }`}
            >
              <div>
                <div
                  className={`inline-flex h-10 w-10 items-center justify-center rounded-xl ${
                    card.accent ? 'bg-white/15 text-white' : 'bg-blue-50 text-blue-700'
                  }`}
                >
                  {card.icon}
                </div>
                <h3
                  className={`mt-3.5 text-base font-bold ${
                    card.accent ? 'text-white' : 'text-slate-900'
                  }`}
                >
                  {card.title}
                </h3>
                <p
                  className={`mt-1.5 text-sm leading-relaxed ${
                    card.accent ? 'text-blue-100' : 'text-slate-600'
                  }`}
                >
                  {card.desc}
                </p>
              </div>
              <div
                className={`mt-4 inline-flex items-center gap-1.5 text-xs font-semibold ${
                  card.accent ? 'text-white' : 'text-blue-700'
                }`}
              >
                <span>Open</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Developer & Founder Profile Section */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
        <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center">
          <img
            src={FOUNDER_PHOTO_PATH}
            alt="Somesh Agnihotri — Developer and Founder of PSEB Smart Study AI"
            referrerPolicy="no-referrer"
            className="h-24 w-24 shrink-0 rounded-2xl border border-slate-200 object-cover object-top shadow-xs sm:h-28 sm:w-28"
          />
          <div className="min-w-0 flex-1">
            <p className="text-xs font-semibold text-blue-700">{t.developerSectionTitle}</p>
            <h2 className="mt-1 text-lg font-bold text-slate-900 sm:text-xl">
              {t.founderExactCredit}
            </h2>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600">
              {t.developerBio}
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-3 text-xs text-slate-500">
              <span>{t.appName}</span>
              <span aria-hidden="true">·</span>
              <button
                type="button"
                onClick={() => onNavigateTab('about')}
                className="font-semibold text-blue-700 hover:underline"
              >
                {t.navAbout}
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
