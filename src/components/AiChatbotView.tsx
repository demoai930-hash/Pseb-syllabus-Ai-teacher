import React, { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  Bot,
  FileText,
  ImagePlus,
  Loader2,
  Send,
  ShieldCheck,
  Trash2,
  User,
  X,
} from 'lucide-react';
import { UiStrings } from '../data/translations';
import { AppLanguage, ChatMessage, PsebChapter, PsebSubject } from '../types/pseb';
import { MarkdownRenderer } from './MarkdownRenderer';

interface AiChatbotViewProps {
  language: AppLanguage;
  t: UiStrings;
  session: string;
  classLevel: number;
  streamLabel: string;
  subject: PsebSubject;
  chapter?: PsebChapter;
  messages: ChatMessage[];
  onMessagesChange: React.Dispatch<React.SetStateAction<ChatMessage[]>>;
  onClearChat: () => void;
}

const MAX_FILE_BYTES = 8 * 1024 * 1024; // 8 MB

export const AiChatbotView: React.FC<AiChatbotViewProps> = ({
  language,
  t,
  session,
  classLevel,
  streamLabel,
  subject,
  chapter,
  messages,
  onMessagesChange,
  onClearChat,
}) => {
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [clearedBanner, setClearedBanner] = useState(false);

  const [attachmentName, setAttachmentName] = useState<string | null>(null);
  const [attachmentMime, setAttachmentMime] = useState<string | null>(null);
  const [attachmentBase64, setAttachmentBase64] = useState<string | null>(null);
  const [attachmentPreviewUrl, setAttachmentPreviewUrl] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const clearAttachment = () => {
    setAttachmentName(null);
    setAttachmentMime(null);
    setAttachmentBase64(null);
    setAttachmentPreviewUrl(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setErrorMsg(null);
    const file = e.target.files?.[0];
    if (!file) return;

    const validTypes = [
      'image/jpeg',
      'image/png',
      'image/webp',
      'image/gif',
      'application/pdf',
    ];
    if (!validTypes.includes(file.type)) {
      setErrorMsg('Please select a JPG, PNG, WebP image or a PDF file.');
      return;
    }
    if (file.size > MAX_FILE_BYTES) {
      setErrorMsg('File size must be under 8 MB.');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : '';
      const base64 = result.includes(',') ? result.split(',')[1] : result;
      setAttachmentName(file.name);
      setAttachmentMime(file.type);
      setAttachmentBase64(base64);
      setAttachmentPreviewUrl(file.type.startsWith('image/') ? result : null);
    };
    reader.onerror = () => {
      setErrorMsg('Could not read the selected file. Please try another file.');
    };
    reader.readAsDataURL(file);
  };

  const handleClear = () => {
    onClearChat();
    clearAttachment();
    setErrorMsg(null);
    setClearedBanner(true);
    setTimeout(() => setClearedBanner(false), 3000);
  };

  const sendQuestion = async (overrideText?: string) => {
    const questionText = (overrideText ?? input).trim();
    if (!questionText && !attachmentBase64) return;
    if (isLoading) return;

    setErrorMsg(null);
    setClearedBanner(false);

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: questionText || `Uploaded file: ${attachmentName}`,
      attachmentName: attachmentName || undefined,
      attachmentPreviewUrl: attachmentPreviewUrl || undefined,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    const nextMessages = [...messages, userMsg];
    onMessagesChange(nextMessages);
    if (!overrideText) setInput('');

    const currentBase64 = attachmentBase64;
    const currentMime = attachmentMime;
    clearAttachment();
    setIsLoading(true);

    try {
      const res = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          language,
          session,
          classLevel,
          streamName: classLevel >= 11 ? streamLabel : '',
          subject: subject.name.en,
          bookName: subject.textbook.en,
          chapter: chapter ? `${chapter.number}. ${chapter.title.en}` : '',
          messages: nextMessages.map((m) => ({ role: m.role, text: m.text })),
          attachmentBase64: currentBase64 || undefined,
          attachmentMimeType: currentMime || undefined,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to get AI response.');
      }

      const aiMsg: ChatMessage = {
        id: `m-${Date.now()}`,
        role: 'model',
        text: data.reply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      onMessagesChange((prev) => [...prev, aiMsg]);
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : 'Unable to reach AI Teacher. Please try again.'
      );
    } finally {
      setIsLoading(false);
    }
  };

  const samplePrompts: Record<AppLanguage, string[]> = {
    en: [
      `Explain the key concepts of ${chapter?.title.en || subject.name.en} in simple steps.`,
      'Solve step-by-step: Find the roots of x² - 5x + 6 = 0.',
      'Explain Active and Passive Voice with 4 easy examples.',
      'Give a 5-mark board exam answer structure for this chapter.',
    ],
    pa: [
      `${chapter?.title.pa || subject.name.pa} ਦੇ ਮੁੱਖ ਨੁਕਤੇ ਸਰਲ ਸ਼ਬਦਾਂ ਵਿੱਚ ਸਮਝਾਓ।`,
      'ਕਦਮ-ਦਰ-ਕਦਮ ਹੱਲ ਕਰੋ: x² - 5x + 6 = 0 ਦੇ ਮੂਲ ਲੱਭੋ।',
      'ਪੰਜਾਬੀ ਵਿਆਕਰਣ ਵਿੱਚ ਨਾਂਵ ਅਤੇ ਇਸ ਦੀਆਂ ਕਿਸਮਾਂ ਉਦਾਹਰਣਾਂ ਸਮੇਤ ਸਮਝਾਓ।',
      'ਇਸ ਅਧਿਆਇ ਵਿੱਚੋਂ 5 ਅੰਕਾਂ ਵਾਲੇ ਸਵਾਲ ਦਾ ਉੱਤਰ ਕਿਵੇਂ ਲਿਖਣਾ ਹੈ?',
    ],
    hi: [
      `${chapter?.title.hi || subject.name.hi} की मुख्य अवधारणाएँ सरल भाषा में समझाएँ।`,
      'चरण-दर-चरण हल करें: x² - 5x + 6 = 0 के मूल ज्ञात कीजिए।',
      'हिन्दी व्याकरण में संधि और उसके भेद उदाहरण सहित समझाएँ।',
      'इस अध्याय से 5 अंक के बोर्ड प्रश्न का उत्तर कैसे लिखें?',
    ],
  };

  return (
    <div className="flex flex-col rounded-2xl border border-slate-200 bg-white overflow-hidden">
      {/* Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-50/70 px-4 py-3.5 sm:px-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-700 text-white">
            <Bot className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-900 sm:text-lg">{t.chatbotTitle}</h2>
            <p className="text-xs text-slate-500">
              {t.classLabel} {classLevel} · {subject.name[language]}
              {chapter ? ` · ${chapter.title[language]}` : ''}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleClear}
          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-red-200 hover:bg-red-50 hover:text-red-700"
        >
          <Trash2 className="h-3.5 w-3.5" />
          <span>{t.clearChat}</span>
        </button>
      </div>

      {/* Privacy Notice */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 bg-blue-50/40 px-4 py-2 text-xs text-slate-600 sm:px-6">
        <div className="flex items-center gap-2">
          <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-emerald-700" />
          <span>{t.temporaryChatNote}</span>
        </div>
        {clearedBanner && (
          <span className="font-semibold text-emerald-700">{t.chatClearedToast}</span>
        )}
      </div>

      {/* Chat Messages Area */}
      <div className="min-h-[380px] max-h-[60vh] overflow-y-auto p-4 space-y-5 sm:p-6">
        {messages.length === 0 ? (
          <div className="mx-auto max-w-2xl py-6 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-700">
              <Bot className="h-6 w-6" />
            </div>
            <h3 className="mt-3 text-base font-bold text-slate-900">{t.chatbotTitle}</h3>
            <p className="mt-1.5 text-sm text-slate-600">{t.chatbotSubtitle}</p>

            <div className="mt-6 text-left">
              <p className="mb-2.5 text-xs font-semibold text-slate-500">{t.samplePromptsTitle}</p>
              <div className="grid gap-2.5 sm:grid-cols-2">
                {samplePrompts[language].map((prompt, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => sendQuestion(prompt)}
                    className="rounded-xl border border-slate-200 bg-slate-50/60 p-3.5 text-left text-xs leading-relaxed font-medium text-slate-700 transition-colors hover:border-blue-300 hover:bg-blue-50/50"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>
          </div>
        ) : (
          messages.map((msg) => {
            const isUser = msg.role === 'user';
            return (
              <div
                key={msg.id}
                className={`flex items-start gap-3 ${isUser ? 'flex-row-reverse' : ''}`}
              >
                <div
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl ${
                    isUser ? 'bg-slate-800 text-white' : 'bg-blue-700 text-white'
                  }`}
                >
                  {isUser ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
                </div>

                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-3 sm:max-w-[78%] ${
                    isUser
                      ? 'bg-blue-700 text-white'
                      : 'border border-slate-200 bg-slate-50/60 text-slate-900'
                  }`}
                >
                  {msg.attachmentPreviewUrl && (
                    <img
                      src={msg.attachmentPreviewUrl}
                      alt={msg.attachmentName || 'Uploaded question'}
                      className="mb-2.5 max-h-56 rounded-xl border border-white/20 object-contain"
                    />
                  )}
                  {!msg.attachmentPreviewUrl && msg.attachmentName && (
                    <div className="mb-2 flex items-center gap-2 rounded-lg bg-white/15 px-2.5 py-1.5 text-xs">
                      <FileText className="h-3.5 w-3.5" />
                      <span>{msg.attachmentName}</span>
                    </div>
                  )}

                  {isUser ? (
                    <p className="whitespace-pre-wrap text-sm leading-relaxed">{msg.text}</p>
                  ) : (
                    <div>
                      <MarkdownRenderer content={msg.text} />
                      <p className="mt-3 border-t border-slate-200 pt-2 text-[11px] text-slate-500">
                        {t.aiDisclaimer}
                      </p>
                    </div>
                  )}

                  <p
                    className={`mt-1.5 text-[10px] tabular-nums ${
                      isUser ? 'text-blue-100' : 'text-slate-400'
                    }`}
                  >
                    {msg.timestamp}
                  </p>
                </div>
              </div>
            );
          })
        )}

        {isLoading && (
          <div className="flex items-start gap-3">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-blue-700 text-white">
              <Bot className="h-4 w-4" />
            </div>
            <div className="flex items-center gap-2.5 rounded-2xl border border-blue-100 bg-blue-50/50 px-4 py-3 text-sm text-blue-900">
              <Loader2 className="h-4 w-4 animate-spin text-blue-700" />
              <span>{t.thinkingMessage}</span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Error Message */}
      {errorMsg && (
        <div className="mx-4 mb-2 flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-800 sm:mx-6">
          <AlertCircle className="h-4 w-4 shrink-0 text-red-600" />
          <span className="flex-1">{errorMsg}</span>
          <button type="button" onClick={() => setErrorMsg(null)} aria-label="Dismiss error">
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Composer */}
      <div className="border-t border-slate-200 bg-white p-3.5 sm:p-4">
        {attachmentName && (
          <div className="mb-2.5 flex items-center justify-between gap-2 rounded-xl border border-blue-200 bg-blue-50/60 px-3 py-2 text-xs text-blue-900">
            <div className="flex items-center gap-2 min-w-0">
              {attachmentPreviewUrl ? (
                <img
                  src={attachmentPreviewUrl}
                  alt={attachmentName}
                  className="h-9 w-9 rounded-lg object-cover"
                />
              ) : (
                <FileText className="h-4 w-4 shrink-0 text-blue-700" />
              )}
              <span className="truncate font-medium">{attachmentName}</span>
            </div>
            <button
              type="button"
              onClick={clearAttachment}
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-600 hover:bg-blue-100"
              aria-label={t.removeFile}
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        )}

        <form
          onSubmit={(e) => {
            e.preventDefault();
            sendQuestion();
          }}
          className="flex flex-col gap-2.5 sm:flex-row sm:items-end"
        >
          <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp,image/gif,application/pdf"
            onChange={handleFileChange}
            className="hidden"
          />

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100"
          >
            <ImagePlus className="h-4 w-4 text-blue-700" />
            <span>{t.uploadImageOrPdf}</span>
          </button>

          <textarea
            rows={2}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                sendQuestion();
              }
            }}
            placeholder={t.chatbotPlaceholder}
            className="min-h-[44px] flex-1 resize-none rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none"
          />

          <button
            type="submit"
            disabled={isLoading || (!input.trim() && !attachmentBase64)}
            className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-xl bg-blue-700 px-5 text-sm font-semibold text-white transition-colors hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Send className="h-4 w-4" />
            <span>{t.sendMessage}</span>
          </button>
        </form>
      </div>
    </div>
  );
};
