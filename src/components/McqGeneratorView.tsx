import React, { useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  HelpCircle,
  Loader2,
  RotateCcw,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { UiStrings } from '../data/translations';
import { AppLanguage, McqQuestion, PsebChapter, PsebSubject } from '../types/pseb';

interface McqGeneratorViewProps {
  language: AppLanguage;
  t: UiStrings;
  classLevel: number;
  streamLabel: string;
  subject: PsebSubject;
  chapter?: PsebChapter;
}

const QUESTION_COUNTS = [10, 20, 30, 50] as const;

export const McqGeneratorView: React.FC<McqGeneratorViewProps> = ({
  language,
  t,
  classLevel,
  streamLabel,
  subject,
  chapter,
}) => {
  const [scope, setScope] = useState<'chapter' | 'topic'>('chapter');
  const [topicInput, setTopicInput] = useState('');
  const [count, setCount] = useState<number>(10);
  const [questions, setQuestions] = useState<McqQuestion[]>([]);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [checkedQuestions, setCheckedQuestions] = useState<Record<number, boolean>>({});
  const [currentIdx, setCurrentIdx] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleGenerate = async () => {
    setErrorMsg(null);
    setIsLoading(true);
    setQuestions([]);
    setSelectedAnswers({});
    setCheckedQuestions({});
    setCurrentIdx(0);
    setQuizFinished(false);

    try {
      const res = await fetch('/api/ai/mcq', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          language,
          classLevel,
          streamName: classLevel >= 11 ? streamLabel : '',
          subject: subject.name.en,
          bookName: subject.textbook.en,
          chapter: chapter ? `${chapter.number}. ${chapter.title.en}` : '',
          topic: scope === 'topic' ? topicInput.trim() : '',
          count,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to generate MCQs.');
      }

      setQuestions(data.questions || []);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to generate MCQs.');
    } finally {
      setIsLoading(false);
    }
  };

  const selectOption = (qIdx: number, optIdx: number) => {
    if (quizFinished) return;
    setSelectedAnswers((prev) => ({ ...prev, [qIdx]: optIdx }));
  };

  const checkCurrentQuestion = (qIdx: number) => {
    setCheckedQuestions((prev) => ({ ...prev, [qIdx]: true }));
  };

  const resetQuiz = () => {
    setSelectedAnswers({});
    setCheckedQuestions({});
    setCurrentIdx(0);
    setQuizFinished(false);
  };

  const computeStats = () => {
    let correct = 0;
    let incorrect = 0;
    let unanswered = 0;
    questions.forEach((q, idx) => {
      const chosen = selectedAnswers[idx];
      if (chosen === undefined) {
        unanswered++;
      } else if (chosen === q.correctIndex) {
        correct++;
      } else {
        incorrect++;
      }
    });
    const pct = questions.length > 0 ? Math.round((correct / questions.length) * 100) : 0;
    return { correct, incorrect, unanswered, pct };
  };

  const currentQ = questions[currentIdx];
  const optionLetters = ['A', 'B', 'C', 'D'];

  return (
    <div className="space-y-6">
      {/* Configuration Card */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-4">
          <div>
            <h2 className="text-lg font-bold text-slate-900 sm:text-xl">{t.mcqTitle}</h2>
            <p className="mt-1 text-sm text-slate-600">{t.mcqSubtitle}</p>
          </div>
          <span className="text-xs font-semibold text-blue-700">{t.aiPracticeLabel}</span>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-slate-600">
          <span>
            {t.classLabel} {classLevel}
          </span>
          <span aria-hidden="true">·</span>
          <span className="font-semibold text-slate-900">{subject.name[language]}</span>
          {chapter && (
            <>
              <span aria-hidden="true">·</span>
              <span>
                {chapter.number}. {chapter.title[language]}
              </span>
            </>
          )}
        </div>

        {/* Scope & Count Controls */}
        <div className="mt-5 grid gap-5 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="inline-flex rounded-xl border border-slate-200 bg-slate-50 p-1">
              <button
                type="button"
                onClick={() => setScope('chapter')}
                className={`min-h-[40px] rounded-lg px-4 py-2 text-xs font-semibold transition-colors ${
                  scope === 'chapter'
                    ? 'bg-white text-blue-700 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {t.mcqScopeChapter}
              </button>
              <button
                type="button"
                onClick={() => setScope('topic')}
                className={`min-h-[40px] rounded-lg px-4 py-2 text-xs font-semibold transition-colors ${
                  scope === 'topic'
                    ? 'bg-white text-blue-700 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {t.mcqScopeTopic}
              </button>
            </div>

            {scope === 'topic' && (
              <input
                type="text"
                value={topicInput}
                onChange={(e) => setTopicInput(e.target.value)}
                placeholder={t.mcqTopicPlaceholder}
                className="mt-3 min-h-[44px] w-full rounded-xl border border-slate-200 bg-white px-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none"
              />
            )}
          </div>

          <div className="lg:col-span-6">
            <p className="mb-2 text-xs font-semibold text-slate-600">{t.mcqCountLabel}</p>
            <div className="grid grid-cols-4 gap-2">
              {QUESTION_COUNTS.map((num) => (
                <button
                  key={num}
                  type="button"
                  onClick={() => setCount(num)}
                  className={`min-h-[44px] rounded-xl border text-sm font-bold tabular-nums transition-colors ${
                    count === num
                      ? 'border-blue-700 bg-blue-700 text-white'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-blue-50/50'
                  }`}
                >
                  {num}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-4">
          <p className="text-xs text-slate-500">{t.aiDisclaimer}</p>
          <button
            type="button"
            onClick={handleGenerate}
            disabled={isLoading || (scope === 'topic' && !topicInput.trim())}
            className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-blue-700 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isLoading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>{t.generatingMcq}</span>
              </>
            ) : (
              <>
                <Sparkles className="h-4 w-4" />
                <span>{t.generateMcqBtn}</span>
              </>
            )}
          </button>
        </div>
      </div>

      {errorMsg && (
        <div className="flex items-center gap-2.5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-800">
          <AlertCircle className="h-4 w-4 shrink-0 text-red-600" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Results Dashboard when Quiz Finished */}
      {quizFinished && questions.length > 0 && (
        <div className="rounded-2xl border border-blue-200 bg-white p-6">
          {(() => {
            const stats = computeStats();
            return (
              <div>
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">
                  <div>
                    <p className="text-xs font-semibold text-blue-700">{t.aiPracticeLabel}</p>
                    <h3 className="text-xl font-bold text-slate-900">{t.quizScoreTitle}</h3>
                  </div>
                  <button
                    type="button"
                    onClick={resetQuiz}
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>{t.retakeQuiz}</span>
                  </button>
                </div>

                <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-4">
                  <div className="rounded-xl border border-blue-100 bg-blue-50/50 p-4">
                    <p className="text-xs text-slate-600">Score</p>
                    <p className="mt-1 text-2xl font-extrabold text-blue-800 tabular-nums">
                      {stats.pct}%
                    </p>
                  </div>
                  <div className="rounded-xl border border-emerald-100 bg-emerald-50/50 p-4">
                    <p className="text-xs text-emerald-800">{t.correctLabel}</p>
                    <p className="mt-1 text-2xl font-extrabold text-emerald-700 tabular-nums">
                      {stats.correct}
                    </p>
                  </div>
                  <div className="rounded-xl border border-red-100 bg-red-50/50 p-4">
                    <p className="text-xs text-red-800">{t.incorrectLabel}</p>
                    <p className="mt-1 text-2xl font-extrabold text-red-700 tabular-nums">
                      {stats.incorrect}
                    </p>
                  </div>
                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                    <p className="text-xs text-slate-600">{t.unansweredLabel}</p>
                    <p className="mt-1 text-2xl font-extrabold text-slate-700 tabular-nums">
                      {stats.unanswered}
                    </p>
                  </div>
                </div>
              </div>
            );
          })()}
        </div>
      )}

      {/* Active Interactive Question Card */}
      {questions.length > 0 && currentQ && (
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 lg:col-span-8">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
              <span className="text-xs font-bold text-blue-700 tabular-nums">
                {t.questionLabel} {currentIdx + 1} / {questions.length}
              </span>
              <span className="text-xs text-slate-500">
                {currentQ.difficulty.toUpperCase()} · {t.aiPracticeLabel}
              </span>
            </div>

            <h3 className="mt-4 text-base font-bold leading-relaxed text-slate-900 sm:text-lg">
              {currentQ.question}
            </h3>

            <div className="mt-5 space-y-2.5">
              {currentQ.options.map((opt, optIdx) => {
                const selected = selectedAnswers[currentIdx] === optIdx;
                const showSolution = quizFinished || checkedQuestions[currentIdx];
                const isCorrect = optIdx === currentQ.correctIndex;

                let btnClass =
                  'border-slate-200 bg-white text-slate-800 hover:border-blue-300 hover:bg-blue-50/40';
                if (selected && !showSolution) {
                  btnClass = 'border-blue-700 bg-blue-50 text-blue-900';
                } else if (showSolution && isCorrect) {
                  btnClass = 'border-emerald-600 bg-emerald-50 text-emerald-900';
                } else if (showSolution && selected && !isCorrect) {
                  btnClass = 'border-red-500 bg-red-50 text-red-900';
                }

                return (
                  <button
                    key={optIdx}
                    type="button"
                    onClick={() => selectOption(currentIdx, optIdx)}
                    className={`flex min-h-[48px] w-full items-center gap-3 rounded-xl border px-4 py-3 text-left text-sm transition-colors ${btnClass}`}
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-current/20 text-xs font-bold tabular-nums">
                      {optionLetters[optIdx]}
                    </span>
                    <span className="flex-1 font-medium leading-snug">{opt}</span>
                    {showSolution && isCorrect && (
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-700" />
                    )}
                    {showSolution && selected && !isCorrect && (
                      <XCircle className="h-4 w-4 shrink-0 text-red-600" />
                    )}
                  </button>
                );
              })}
            </div>

            {(quizFinished || checkedQuestions[currentIdx]) && (
              <div className="mt-5 rounded-xl border border-blue-100 bg-blue-50/60 p-4">
                <p className="text-xs font-bold text-blue-900">{t.explanationLabel}</p>
                <p className="mt-1 text-sm leading-relaxed text-slate-700">
                  {currentQ.explanation}
                </p>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={currentIdx === 0}
                  onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
                  className="inline-flex min-h-[42px] items-center gap-1 rounded-xl border border-slate-200 px-3.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40"
                >
                  <ChevronLeft className="h-4 w-4" />
                  <span>{t.prevQuestion}</span>
                </button>
                <button
                  type="button"
                  disabled={currentIdx === questions.length - 1}
                  onClick={() => setCurrentIdx((i) => Math.min(questions.length - 1, i + 1))}
                  className="inline-flex min-h-[42px] items-center gap-1 rounded-xl border border-slate-200 px-3.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40"
                >
                  <span>{t.nextQuestion}</span>
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>

              <div className="flex items-center gap-2">
                {!quizFinished && (
                  <button
                    type="button"
                    disabled={selectedAnswers[currentIdx] === undefined}
                    onClick={() => checkCurrentQuestion(currentIdx)}
                    className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-blue-200 bg-blue-50 px-4 text-xs font-semibold text-blue-800 hover:bg-blue-100 disabled:opacity-40"
                  >
                    <HelpCircle className="h-3.5 w-3.5" />
                    <span>{t.checkAnswer}</span>
                  </button>
                )}

                {!quizFinished && (
                  <button
                    type="button"
                    onClick={() => setQuizFinished(true)}
                    className="inline-flex min-h-[42px] items-center rounded-xl bg-blue-700 px-4 text-xs font-semibold text-white hover:bg-blue-800"
                  >
                    {t.finishQuiz}
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Question Palette */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 lg:col-span-4">
            <p className="text-xs font-bold text-slate-700">
              {t.questionLabel} Palette ({questions.length})
            </p>
            <div className="mt-3 grid grid-cols-5 gap-2">
              {questions.map((q, idx) => {
                const chosen = selectedAnswers[idx];
                const isCurrent = idx === currentIdx;
                const evaluated = quizFinished || checkedQuestions[idx];
                let style = 'border-slate-200 bg-white text-slate-700';
                if (evaluated && chosen !== undefined) {
                  style =
                    chosen === q.correctIndex
                      ? 'border-emerald-600 bg-emerald-50 text-emerald-800'
                      : 'border-red-500 bg-red-50 text-red-800';
                } else if (chosen !== undefined) {
                  style = 'border-blue-600 bg-blue-50 text-blue-800';
                }
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setCurrentIdx(idx)}
                    className={`min-h-[40px] rounded-lg border text-xs font-bold tabular-nums transition-colors ${style} ${
                      isCurrent ? 'ring-2 ring-blue-600 ring-offset-1' : ''
                    }`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
