import React, { useRef, useState } from 'react';
import {
  AlertCircle,
  BookCheck,
  BookOpen,
  Camera,
  CheckCircle2,
  ClipboardCheck,
  FileSpreadsheet,
  FileText,
  HelpCircle,
  Link2,
  ListChecks,
  Loader2,
  NotebookPen,
  Sparkles,
  ToggleLeft,
  X,
} from 'lucide-react';
import { UiStrings } from '../data/translations';
import {
  AppLanguage,
  FillBlankItem,
  MatchFollowingItem,
  PsebChapter,
  PsebSubject,
  StudyToolType,
  TrueFalseItem,
} from '../types/pseb';
import { MarkdownRenderer } from './MarkdownRenderer';

interface StudyToolsViewProps {
  language: AppLanguage;
  t: UiStrings;
  classLevel: number;
  streamLabel: string;
  subject: PsebSubject;
  chapter?: PsebChapter;
  exercise: string;
  customTopic: string;
  activeTool: StudyToolType;
  onSelectTool: (tool: StudyToolType) => void;
}

const TOOL_LIST: Array<{ id: StudyToolType; icon: React.ReactNode }> = [
  { id: 'exercise_solver', icon: <Camera className="h-4 w-4" /> },
  { id: 'short_long_qa', icon: <BookCheck className="h-4 w-4" /> },
  { id: 'important_questions', icon: <Sparkles className="h-4 w-4" /> },
  { id: 'fill_blanks', icon: <ListChecks className="h-4 w-4" /> },
  { id: 'true_false', icon: <ToggleLeft className="h-4 w-4" /> },
  { id: 'match_following', icon: <Link2 className="h-4 w-4" /> },
  { id: 'very_short_qa', icon: <HelpCircle className="h-4 w-4" /> },
  { id: 'chapter_summary', icon: <BookOpen className="h-4 w-4" /> },
  { id: 'revision_notes', icon: <NotebookPen className="h-4 w-4" /> },
  { id: 'sample_paper', icon: <FileSpreadsheet className="h-4 w-4" /> },
  { id: 'practice_test', icon: <ClipboardCheck className="h-4 w-4" /> },
  { id: 'grammar_exercise', icon: <FileText className="h-4 w-4" /> },
];

export const StudyToolsView: React.FC<StudyToolsViewProps> = ({
  language,
  t,
  classLevel,
  streamLabel,
  subject,
  chapter,
  exercise,
  customTopic,
  activeTool,
  onSelectTool,
}) => {
  const [customQuestion, setCustomQuestion] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const [markdownOutput, setMarkdownOutput] = useState<string | null>(null);
  const [fillBlankItems, setFillBlankItems] = useState<FillBlankItem[]>([]);
  const [fillInputs, setFillInputs] = useState<Record<number, string>>({});
  const [fillChecked, setFillChecked] = useState(false);

  const [trueFalseItems, setTrueFalseItems] = useState<TrueFalseItem[]>([]);
  const [tfInputs, setTfInputs] = useState<Record<number, boolean>>({});
  const [tfChecked, setTfChecked] = useState(false);

  const [matchItems, setMatchItems] = useState<MatchFollowingItem[]>([]);
  const [shuffledRights, setShuffledRights] = useState<string[]>([]);
  const [matchInputs, setMatchInputs] = useState<Record<number, string>>({});
  const [matchChecked, setMatchChecked] = useState(false);

  const [fileName, setFileName] = useState<string | null>(null);
  const [fileMime, setFileMime] = useState<string | null>(null);
  const [fileBase64, setFileBase64] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const clearFile = () => {
    setFileName(null);
    setFileMime(null);
    setFileBase64(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleFilePick = (e: React.ChangeEvent<HTMLInputElement>) => {
    setErrorMsg(null);
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 8 * 1024 * 1024) {
      setErrorMsg('File size must be under 8 MB.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const res = typeof reader.result === 'string' ? reader.result : '';
      setFileName(file.name);
      setFileMime(file.type);
      setFileBase64(res.includes(',') ? res.split(',')[1] : res);
    };
    reader.readAsDataURL(file);
  };

  const runTool = async () => {
    setErrorMsg(null);
    setIsLoading(true);
    setMarkdownOutput(null);
    setFillBlankItems([]);
    setFillInputs({});
    setFillChecked(false);
    setTrueFalseItems([]);
    setTfInputs({});
    setTfChecked(false);
    setMatchItems([]);
    setMatchInputs({});
    setMatchChecked(false);

    try {
      const res = await fetch('/api/ai/study-tool', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          toolType: activeTool,
          language,
          classLevel,
          streamName: classLevel >= 11 ? streamLabel : '',
          subject: subject.name.en,
          bookName: subject.textbook.en,
          chapter: chapter ? `${chapter.number}. ${chapter.title.en}` : '',
          exercise,
          topic: customTopic,
          customPrompt: customQuestion.trim(),
          attachmentBase64: fileBase64 || undefined,
          attachmentMimeType: fileMime || undefined,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to generate study material.');
      }

      if (data.structuredType === 'fill_blanks') {
        setFillBlankItems(data.items || []);
      } else if (data.structuredType === 'true_false') {
        setTrueFalseItems(data.items || []);
      } else if (data.structuredType === 'match_following') {
        const items: MatchFollowingItem[] = data.items || [];
        setMatchItems(items);
        const rights = items.map((i) => i.rightMatch);
        // Deterministic-safe shuffle
        for (let i = rights.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [rights[i], rights[j]] = [rights[j], rights[i]];
        }
        setShuffledRights(rights);
      } else {
        setMarkdownOutput(data.content || '');
      }
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to generate study material.');
    } finally {
      setIsLoading(false);
    }
  };

  const activeInfo = t.toolNames[activeTool];

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-2 border-b border-slate-100 pb-4">
          <div>
            <h2 className="text-lg font-bold text-slate-900 sm:text-xl">{t.toolsTitle}</h2>
            <p className="mt-1 text-sm text-slate-600">{t.toolsSubtitle}</p>
          </div>
          <span className="text-xs font-semibold text-blue-700">{t.aiPracticeLabel}</span>
        </div>

        {/* 12 Study Tool Tabs */}
        <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
          {TOOL_LIST.map((item) => {
            const active = activeTool === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTool(item.id)}
                className={`flex min-h-[44px] items-center gap-2 rounded-xl border px-3 py-2 text-left text-xs font-semibold transition-colors ${
                  active
                    ? 'border-blue-700 bg-blue-700 text-white'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-blue-50/50'
                }`}
              >
                <span className="shrink-0">{item.icon}</span>
                <span className="truncate">{t.toolNames[item.id].title}</span>
              </button>
            );
          })}
        </div>

        {/* Selected Tool Action Panel */}
        <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-base font-bold text-slate-900">{activeInfo.title}</h3>
              <p className="mt-0.5 text-xs text-slate-600">{activeInfo.desc}</p>
            </div>
            <p className="text-xs font-medium text-slate-500">
              {t.classLabel} {classLevel} · {subject.name[language]}
              {chapter ? ` · ${chapter.title[language]}` : ''}
            </p>
          </div>

          {activeTool === 'exercise_solver' && (
            <p className="mt-3 rounded-lg border border-blue-200 bg-blue-50 px-3 py-2 text-xs text-blue-900">
              {t.uploadExerciseHint}
            </p>
          )}

          <div className="mt-4 space-y-3">
            <label
              htmlFor="study-tool-prompt"
              className="block text-xs font-semibold text-slate-700"
            >
              {t.customQuestionLabel}
            </label>
            <textarea
              id="study-tool-prompt"
              rows={3}
              value={customQuestion}
              onChange={(e) => setCustomQuestion(e.target.value)}
              placeholder={t.customQuestionPlaceholder}
              className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none"
            />

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/jpeg,image/png,image/webp,application/pdf"
                  onChange={handleFilePick}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
                >
                  <Camera className="h-4 w-4 text-blue-700" />
                  <span>{t.uploadImageOrPdf}</span>
                </button>
                {fileName && (
                  <span className="inline-flex items-center gap-1.5 rounded-lg border border-blue-200 bg-blue-50 px-2.5 py-1 text-xs font-medium text-blue-800">
                    <span className="max-w-[160px] truncate">{fileName}</span>
                    <button type="button" onClick={clearFile} aria-label={t.removeFile}>
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </span>
                )}
              </div>

              <button
                type="button"
                onClick={runTool}
                disabled={isLoading}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-blue-700 px-5 text-sm font-semibold text-white transition-colors hover:bg-blue-800 disabled:opacity-50"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>{t.generatingTool}</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="h-4 w-4" />
                    <span>{t.generateToolBtn}</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {errorMsg && (
        <div className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-800">
          <AlertCircle className="h-4 w-4 shrink-0 text-red-600" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Interactive Fill in the Blanks */}
      {fillBlankItems.length > 0 && (
        <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
            <h3 className="text-base font-bold text-slate-900">
              {t.toolNames.fill_blanks.title} · {t.aiPracticeLabel}
            </h3>
            <button
              type="button"
              onClick={() => setFillChecked((v) => !v)}
              className="min-h-[40px] rounded-xl bg-blue-700 px-4 text-xs font-semibold text-white hover:bg-blue-800"
            >
              {fillChecked ? t.hideAnswer : t.checkAnswersBtn}
            </button>
          </div>
          {fillBlankItems.map((item, idx) => {
            const val = (fillInputs[idx] || '').trim().toLowerCase();
            const correct = val === item.answer.trim().toLowerCase();
            return (
              <div key={idx} className="rounded-xl border border-slate-200 p-4 space-y-2">
                <p className="text-sm font-medium text-slate-900">
                  {idx + 1}. {item.sentence}
                </p>
                <div className="flex flex-wrap items-center gap-3">
                  <input
                    type="text"
                    value={fillInputs[idx] || ''}
                    onChange={(e) => setFillInputs((p) => ({ ...p, [idx]: e.target.value }))}
                    placeholder="Type answer..."
                    className="min-h-[40px] flex-1 min-w-[180px] rounded-lg border border-slate-200 px-3 text-sm focus:border-blue-600 focus:outline-none"
                  />
                  <span className="text-xs text-slate-500">Hint: {item.hint}</span>
                </div>
                {fillChecked && (
                  <div
                    className={`rounded-lg px-3 py-2 text-xs ${
                      correct
                        ? 'bg-emerald-50 text-emerald-900'
                        : 'bg-blue-50 text-blue-900'
                    }`}
                  >
                    <p className="font-bold">
                      Answer: {item.answer}
                    </p>
                    <p className="mt-0.5 text-slate-700">{item.explanation}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Interactive True / False */}
      {trueFalseItems.length > 0 && (
        <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
            <h3 className="text-base font-bold text-slate-900">
              {t.toolNames.true_false.title} · {t.aiPracticeLabel}
            </h3>
            <button
              type="button"
              onClick={() => setTfChecked((v) => !v)}
              className="min-h-[40px] rounded-xl bg-blue-700 px-4 text-xs font-semibold text-white hover:bg-blue-800"
            >
              {tfChecked ? t.hideAnswer : t.checkAnswersBtn}
            </button>
          </div>
          {trueFalseItems.map((item, idx) => {
            const chosen = tfInputs[idx];
            const isCorrect = chosen === item.isTrue;
            return (
              <div key={idx} className="rounded-xl border border-slate-200 p-4 space-y-2.5">
                <p className="text-sm font-medium text-slate-900">
                  {idx + 1}. {item.statement}
                </p>
                <div className="flex gap-2">
                  {[true, false].map((val) => (
                    <button
                      key={String(val)}
                      type="button"
                      onClick={() => setTfInputs((p) => ({ ...p, [idx]: val }))}
                      className={`min-h-[40px] rounded-lg border px-4 text-xs font-semibold transition-colors ${
                        chosen === val
                          ? 'border-blue-700 bg-blue-700 text-white'
                          : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      {val ? 'True / ਸਹੀ / सही' : 'False / ਗ਼ਲਤ / गलत'}
                    </button>
                  ))}
                </div>
                {tfChecked && (
                  <div
                    className={`rounded-lg px-3 py-2 text-xs ${
                      chosen !== undefined && isCorrect
                        ? 'bg-emerald-50 text-emerald-900'
                        : 'bg-blue-50 text-blue-900'
                    }`}
                  >
                    <p className="font-bold">
                      {item.isTrue ? 'True' : 'False'} — {item.explanation}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Interactive Match the Following */}
      {matchItems.length > 0 && (
        <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
            <h3 className="text-base font-bold text-slate-900">
              {t.toolNames.match_following.title} · {t.aiPracticeLabel}
            </h3>
            <button
              type="button"
              onClick={() => setMatchChecked((v) => !v)}
              className="min-h-[40px] rounded-xl bg-blue-700 px-4 text-xs font-semibold text-white hover:bg-blue-800"
            >
              {matchChecked ? t.hideAnswer : t.checkAnswersBtn}
            </button>
          </div>
          {matchItems.map((item, idx) => {
            const chosen = matchInputs[idx] || '';
            const isCorrect = chosen === item.rightMatch;
            return (
              <div
                key={idx}
                className="grid items-center gap-3 rounded-xl border border-slate-200 p-4 sm:grid-cols-12"
              >
                <p className="text-sm font-semibold text-slate-900 sm:col-span-5">
                  {idx + 1}. {item.leftItem}
                </p>
                <div className="sm:col-span-7">
                  <select
                    value={chosen}
                    onChange={(e) => setMatchInputs((p) => ({ ...p, [idx]: e.target.value }))}
                    className="min-h-[42px] w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-800 focus:border-blue-600 focus:outline-none"
                  >
                    <option value="">-- Select match --</option>
                    {shuffledRights.map((r, rIdx) => (
                      <option key={rIdx} value={r}>
                        {r}
                      </option>
                    ))}
                  </select>
                  {matchChecked && (
                    <p
                      className={`mt-1.5 flex items-center gap-1.5 text-xs font-medium ${
                        isCorrect ? 'text-emerald-700' : 'text-blue-800'
                      }`}
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                      <span>
                        {item.rightMatch} ({item.explanation})
                      </span>
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Markdown Output */}
      {markdownOutput && (
        <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
            <h3 className="text-base font-bold text-slate-900">{activeInfo.title}</h3>
            <span className="text-xs font-semibold text-blue-700">{t.aiPracticeLabel}</span>
          </div>
          <MarkdownRenderer content={markdownOutput} />
          <p className="mt-6 border-t border-slate-100 pt-3 text-xs text-slate-500">
            {t.aiDisclaimer}
          </p>
        </div>
      )}
    </div>
  );
};
