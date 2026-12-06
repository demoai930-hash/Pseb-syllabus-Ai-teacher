import { useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  Bot,
  CheckSquare,
  ExternalLink,
  Info,
  Languages,
  LayoutDashboard,
  Wrench,
} from 'lucide-react';
import { AboutView } from './components/AboutView';
import { AiChatbotView } from './components/AiChatbotView';
import { DashboardView, FOUNDER_PHOTO_PATH } from './components/DashboardView';
import { McqGeneratorView } from './components/McqGeneratorView';
import { OfflineIndicator, PWAInstallButton } from './components/PWAInstallButton';
import { StudyToolsView } from './components/StudyToolsView';
import { ACADEMIC_SESSIONS, getSubjectsForClassAndStream } from './data/psebCurriculum';
import { UI_TRANSLATIONS } from './data/translations';
import { AppLanguage, ChatMessage, NavTab, StreamId, StudyToolType } from './types/pseb';

export default function App() {
  const [language, setLanguage] = useState<AppLanguage>('en');
  const [activeTab, setActiveTab] = useState<NavTab>('dashboard');
  const [session, setSession] = useState<string>(ACADEMIC_SESSIONS[0]);
  const [classLevel, setClassLevel] = useState<number>(10);
  const [stream, setStream] = useState<StreamId>('science_non_med');
  const [selectedSubjectId, setSelectedSubjectId] = useState<string>('sec_math');
  const [selectedChapterId, setSelectedChapterId] = useState<string>('ch-1');
  const [selectedExercise, setSelectedExercise] = useState<string>('Ex 1.1');
  const [customTopic, setCustomTopic] = useState<string>('');
  const [activeTool, setActiveTool] = useState<StudyToolType>('exercise_solver');

  // Temporary in-memory chat only (no database, no cloud storage, cleared on exit or Clear Chat)
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);

  const t = UI_TRANSLATIONS[language];

  const subjects = useMemo(
    () => getSubjectsForClassAndStream(classLevel, stream),
    [classLevel, stream]
  );

  // Keep selectedSubjectId, selectedChapterId, and selectedExercise synchronized when class/stream changes
  useEffect(() => {
    const validSubject = subjects.find((s) => s.id === selectedSubjectId) ?? subjects[0];
    if (validSubject && validSubject.id !== selectedSubjectId) {
      setSelectedSubjectId(validSubject.id);
    }
    const validChapter =
      validSubject?.chapters.find((c) => c.id === selectedChapterId) ??
      validSubject?.chapters[0];
    if (validChapter && validChapter.id !== selectedChapterId) {
      setSelectedChapterId(validChapter.id);
      setSelectedExercise(validChapter.exercises[0] ?? 'Exercise 1');
    } else if (validChapter && !validChapter.exercises.includes(selectedExercise)) {
      setSelectedExercise(validChapter.exercises[0] ?? 'Exercise 1');
    }
  }, [subjects, selectedSubjectId, selectedChapterId, selectedExercise]);

  // Clear temporary chat automatically when the user exits / closes tab
  useEffect(() => {
    const handleUnload = () => {
      setChatMessages([]);
    };
    window.addEventListener('beforeunload', handleUnload);
    return () => {
      window.removeEventListener('beforeunload', handleUnload);
      setChatMessages([]);
    };
  }, []);

  const currentSubject = subjects.find((s) => s.id === selectedSubjectId) ?? subjects[0];
  const currentChapter =
    currentSubject?.chapters.find((c) => c.id === selectedChapterId) ??
    currentSubject?.chapters[0];

  const streamLabelMap: Record<StreamId, string> = {
    general: t.streamGeneral,
    science_non_med: t.streamScienceNonMed,
    science_med: t.streamScienceMed,
    commerce: t.streamCommerce,
    arts: t.streamArts,
  };

  const handleClassChange = (level: number) => {
    setClassLevel(level);
    const nextStream: StreamId = level >= 11 ? (stream === 'general' ? 'science_non_med' : stream) : 'general';
    if (level >= 11 && stream === 'general') {
      setStream('science_non_med');
    }
    const nextSubjects = getSubjectsForClassAndStream(level, nextStream);
    const firstSub = nextSubjects[0];
    if (firstSub) {
      setSelectedSubjectId(firstSub.id);
      const firstCh = firstSub.chapters[0];
      if (firstCh) {
        setSelectedChapterId(firstCh.id);
        setSelectedExercise(firstCh.exercises[0] ?? 'Exercise 1');
      }
    }
  };

  const handleSubjectChange = (subjectId: string) => {
    setSelectedSubjectId(subjectId);
    const sub = subjects.find((s) => s.id === subjectId);
    const firstCh = sub?.chapters[0];
    if (firstCh) {
      setSelectedChapterId(firstCh.id);
      setSelectedExercise(firstCh.exercises[0] ?? 'Exercise 1');
    }
  };

  const handleChapterChange = (chapterId: string) => {
    setSelectedChapterId(chapterId);
    const ch = currentSubject?.chapters.find((c) => c.id === chapterId);
    if (ch) {
      setSelectedExercise(ch.exercises[0] ?? 'Exercise 1');
    }
  };

  const handleOpenStudyTool = (tool: StudyToolType) => {
    setActiveTool(tool);
    setActiveTab('tools');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigate = (tab: NavTab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navItems: Array<{ id: NavTab; label: string; icon: typeof LayoutDashboard }> = [
    { id: 'dashboard', label: t.navDashboard, icon: LayoutDashboard },
    { id: 'chat', label: t.navChat, icon: Bot },
    { id: 'mcq', label: t.navMcq, icon: CheckSquare },
    { id: 'tools', label: t.navTools, icon: Wrench },
    { id: 'about', label: t.navAbout, icon: Info },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      {/* Top Navigation Bar (Strict 3-Zone Contract on Desktop, Compact on Mobile) */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-8 px-4 sm:h-16 sm:px-6 lg:px-8">
          {/* Zone 1: Brand Title */}
          <button
            type="button"
            onClick={() => handleNavigate('dashboard')}
            className="flex items-center gap-2.5 text-left whitespace-nowrap shrink-0"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-700 text-white">
              <BookOpen className="h-4 w-4" />
            </span>
            <span className="font-display text-base font-extrabold tracking-tight text-slate-900 sm:text-lg">
              {t.appName}
            </span>
          </button>

          {/* Zone 2: Single-line Nav Links */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
            {navItems.map((item) => {
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavigate(item.id)}
                  className={`py-1 transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'border-b-2 border-blue-700 font-semibold text-blue-700'
                      : 'hover:text-slate-900'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 Primary Action */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => handleNavigate('chat')}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-blue-700 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-800 whitespace-nowrap shrink-0"
            >
              <Bot className="h-3.5 w-3.5" />
              <span>{t.askTeacherCta}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Workspace */}
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-5 pb-24 sm:px-6 sm:py-7 md:pb-10 lg:px-8">
        {/* Persistent Quick Language & Context Toolbar on Sub-Views */}
        {activeTab !== 'dashboard' && (
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600">
              <span className="font-bold text-slate-900">
                {t.classLabel} {classLevel}
              </span>
              {classLevel >= 11 && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>{streamLabelMap[stream]}</span>
                </>
              )}
              <span aria-hidden="true">·</span>
              <span className="font-semibold text-blue-800">
                {currentSubject?.name[language]}
              </span>
              {currentChapter && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="max-w-[260px] truncate">
                    {currentChapter.number}. {currentChapter.title[language]}
                  </span>
                </>
              )}
            </div>

            <div className="flex items-center gap-1.5">
              <Languages className="mr-1 h-3.5 w-3.5 text-slate-500" />
              {(['pa', 'hi', 'en'] as AppLanguage[]).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLanguage(code)}
                  className={`min-h-[34px] rounded-lg px-2.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    language === code
                      ? 'bg-blue-700 text-white'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {code === 'pa' ? 'ਪੰਜਾਬੀ' : code === 'hi' ? 'हिन्दी' : 'English'}
                </button>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'dashboard' && (
          <DashboardView
            language={language}
            onLanguageChange={setLanguage}
            t={t}
            session={session}
            onSessionChange={setSession}
            classLevel={classLevel}
            onClassChange={handleClassChange}
            stream={stream}
            onStreamChange={setStream}
            subjects={subjects}
            selectedSubjectId={selectedSubjectId}
            onSubjectChange={handleSubjectChange}
            selectedChapterId={selectedChapterId}
            onChapterChange={handleChapterChange}
            selectedExercise={selectedExercise}
            onExerciseChange={setSelectedExercise}
            customTopic={customTopic}
            onCustomTopicChange={setCustomTopic}
            onNavigateTab={handleNavigate}
            onOpenStudyTool={handleOpenStudyTool}
          />
        )}

        {activeTab === 'chat' && currentSubject && (
          <AiChatbotView
            language={language}
            t={t}
            session={session}
            classLevel={classLevel}
            streamLabel={streamLabelMap[stream]}
            subject={currentSubject}
            chapter={currentChapter}
            messages={chatMessages}
            onMessagesChange={setChatMessages}
            onClearChat={() => setChatMessages([])}
          />
        )}

        {activeTab === 'mcq' && currentSubject && (
          <McqGeneratorView
            language={language}
            t={t}
            classLevel={classLevel}
            streamLabel={streamLabelMap[stream]}
            subject={currentSubject}
            chapter={currentChapter}
          />
        )}

        {activeTab === 'tools' && currentSubject && (
          <StudyToolsView
            language={language}
            t={t}
            classLevel={classLevel}
            streamLabel={streamLabelMap[stream]}
            subject={currentSubject}
            chapter={currentChapter}
            exercise={selectedExercise}
            customTopic={customTopic}
            activeTool={activeTool}
            onSelectTool={setActiveTool}
          />
        )}

        {activeTab === 'about' && <AboutView t={t} />}
      </main>

      {/* App Footer with Developer Identity & Photo */}
      <footer className="border-t border-slate-200 bg-white pb-20 md:pb-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-8 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <div className="flex items-center gap-4">
            <img
              src={FOUNDER_PHOTO_PATH}
              alt="Somesh Agnihotri"
              referrerPolicy="no-referrer"
              className="h-14 w-14 shrink-0 rounded-xl border border-slate-200 object-cover object-top"
            />
            <div>
              <p className="text-sm font-bold text-slate-900">{t.appName}</p>
              <p className="text-xs font-semibold text-blue-700">{t.founderExactCredit}</p>
              <p className="mt-1 max-w-xl text-xs text-slate-500">{t.footerDisclaimer}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <PWAInstallButton installLabel={t.installApp} iosLabel={t.installOnIos} />
            <a
              href="https://www.pseb.ac.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 hover:text-blue-700"
            >
              <span>{t.visitOfficialSite}</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </footer>

      {/* Mobile Bottom Navigation Bar */}
      <nav
        aria-label="Mobile Navigation"
        className="fixed bottom-0 left-0 right-0 z-40 border-t border-slate-200 bg-white/95 backdrop-blur-md md:hidden pb-safe"
      >
        <div className="grid h-16 grid-cols-5 items-center">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavigate(item.id)}
                className={`flex min-h-[48px] flex-col items-center justify-center px-1 transition-colors ${
                  active ? 'text-blue-700' : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                <Icon className="h-5 w-5" />
                <span className="mt-1 max-w-full truncate text-[10px] font-semibold tracking-tight">
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      <OfflineIndicator message={t.offlineBanner} />
    </div>
  );
}
