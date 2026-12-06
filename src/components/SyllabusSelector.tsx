import React from 'react';
import { BookOpen, GraduationCap, Layers } from 'lucide-react';
import { ACADEMIC_SESSIONS, PSEB_CLASSES } from '../data/psebCurriculum';
import { UiStrings } from '../data/translations';
import { AppLanguage, PsebChapter, PsebSubject, StreamId } from '../types/pseb';

interface SyllabusSelectorProps {
  language: AppLanguage;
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
  compact?: boolean;
}

export const SyllabusSelector: React.FC<SyllabusSelectorProps> = ({
  language,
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
  compact = false,
}) => {
  const activeSubject = subjects.find((s) => s.id === selectedSubjectId) ?? subjects[0];
  const chapters: PsebChapter[] = activeSubject?.chapters ?? [];
  const activeChapter = chapters.find((c) => c.id === selectedChapterId) ?? chapters[0];
  const exercises = activeChapter?.exercises ?? [];

  const streamOptions: Array<{ id: StreamId; label: string }> = [
    { id: 'science_non_med', label: t.streamScienceNonMed },
    { id: 'science_med', label: t.streamScienceMed },
    { id: 'commerce', label: t.streamCommerce },
    { id: 'arts', label: t.streamArts },
  ];

  const getStageLabel = (lvl: number) => {
    if (lvl <= 5) return t.stagePrimary;
    if (lvl <= 8) return t.stageMiddle;
    if (lvl <= 10) return t.stageSecondary;
    return t.stageSenior;
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
            <GraduationCap className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-900">{t.curriculumContextTitle}</h2>
            <p className="text-xs text-slate-500">
              {t.officialBoardLabel} · {getStageLabel(classLevel)}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <label htmlFor="pseb-session" className="text-xs font-medium text-slate-500">
            {t.academicSession}:
          </label>
          <select
            id="pseb-session"
            value={session}
            onChange={(e) => onSessionChange(e.target.value)}
            className="min-h-[38px] rounded-lg border border-slate-200 bg-slate-50 px-2.5 text-xs font-semibold text-slate-800 focus:border-blue-600 focus:outline-none"
          >
            {ACADEMIC_SESSIONS.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Class 1-12 Selector */}
      <div className="mt-4">
        <label className="mb-2 block text-xs font-semibold text-slate-600">
          {t.selectYourClass}
        </label>
        <div className="grid grid-cols-4 gap-2 sm:grid-cols-6 lg:grid-cols-12">
          {PSEB_CLASSES.map((cls) => {
            const active = cls.level === classLevel;
            return (
              <button
                key={cls.level}
                type="button"
                onClick={() => onClassChange(cls.level)}
                className={`min-h-[44px] rounded-xl border px-2 py-2 text-sm font-semibold tabular-nums transition-colors ${
                  active
                    ? 'border-blue-700 bg-blue-700 text-white shadow-xs'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-blue-300 hover:bg-blue-50/50'
                }`}
              >
                {cls.level}
              </button>
            );
          })}
        </div>
      </div>

      {/* Stream Selector for Classes 11-12 */}
      {classLevel >= 11 && (
        <div className="mt-4">
          <label className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-slate-600">
            <Layers className="h-3.5 w-3.5 text-blue-600" />
            <span>{t.selectStream}</span>
          </label>
          <div className="flex flex-wrap gap-2">
            {streamOptions.map((opt) => {
              const active = stream === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onStreamChange(opt.id)}
                  className={`min-h-[40px] rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'border-blue-700 bg-blue-50 text-blue-800'
                      : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Subject, Textbook, Chapter, Exercise */}
      <div className={`mt-4 grid gap-4 ${compact ? 'sm:grid-cols-2' : 'sm:grid-cols-2 lg:grid-cols-3'}`}>
        <div>
          <label htmlFor="pseb-subject" className="mb-1.5 block text-xs font-semibold text-slate-600">
            {t.selectSubject}
          </label>
          <select
            id="pseb-subject"
            value={activeSubject?.id || ''}
            onChange={(e) => onSubjectChange(e.target.value)}
            className="min-h-[44px] w-full rounded-xl border border-slate-200 bg-white px-3 text-sm font-medium text-slate-800 focus:border-blue-600 focus:outline-none"
          >
            {subjects.map((sub) => (
              <option key={sub.id} value={sub.id}>
                {sub.name[language]}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="pseb-chapter" className="mb-1.5 block text-xs font-semibold text-slate-600">
            {t.selectChapter}
          </label>
          <select
            id="pseb-chapter"
            value={activeChapter?.id || ''}
            onChange={(e) => onChapterChange(e.target.value)}
            className="min-h-[44px] w-full rounded-xl border border-slate-200 bg-white px-3 text-sm font-medium text-slate-800 focus:border-blue-600 focus:outline-none"
          >
            {chapters.map((ch) => (
              <option key={ch.id} value={ch.id}>
                {ch.number}. {ch.title[language]}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="pseb-exercise" className="mb-1.5 block text-xs font-semibold text-slate-600">
            {t.selectExercise}
          </label>
          <select
            id="pseb-exercise"
            value={selectedExercise}
            onChange={(e) => onExerciseChange(e.target.value)}
            className="min-h-[44px] w-full rounded-xl border border-slate-200 bg-white px-3 text-sm font-medium text-slate-800 focus:border-blue-600 focus:outline-none"
          >
            {exercises.map((ex) => (
              <option key={ex} value={ex}>
                {ex}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Textbook Identity + Optional Topic Input */}
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <div className="flex items-center gap-3 rounded-xl border border-blue-100 bg-blue-50/50 px-3.5 py-2.5">
          <BookOpen className="h-4 w-4 shrink-0 text-blue-700" />
          <div className="min-w-0">
            <p className="text-[11px] font-medium text-slate-500">{t.selectTextbook}</p>
            <p className="truncate text-sm font-semibold text-slate-900">
              {activeSubject?.textbook[language]}
            </p>
          </div>
        </div>

        <div>
          <label htmlFor="pseb-topic" className="sr-only">
            {t.customTopicLabel}
          </label>
          <input
            id="pseb-topic"
            type="text"
            value={customTopic}
            onChange={(e) => onCustomTopicChange(e.target.value)}
            placeholder={t.customTopicPlaceholder}
            className="min-h-[44px] w-full rounded-xl border border-slate-200 bg-white px-3.5 text-sm text-slate-800 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none"
          />
        </div>
      </div>
    </div>
  );
};
