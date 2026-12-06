import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, Type } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const MODEL_NAME = 'gemini-4-hydrogen';

const ALLOWED_MIME_TYPES = new Set([
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/gif',
  'application/pdf',
]);

type AppLanguage = 'pa' | 'hi' | 'en';

interface ChatMessageInput {
  role: 'user' | 'model';
  text: string;
}

function getLanguageInstruction(lang: string): string {
  if (lang === 'pa') {
    return 'Punjabi (ਪੰਜਾਬੀ in Gurmukhi script). Write ALL headings, explanations, steps, and answers in clear, natural Punjabi (Gurmukhi script). Mathematical symbols and standard scientific formulas may remain in standard notation alongside Punjabi explanations.';
  }
  if (lang === 'hi') {
    return 'Hindi (हिन्दी in Devanagari script). Write ALL headings, explanations, steps, and answers in clear, natural Hindi (Devanagari script). Mathematical symbols and standard scientific formulas may remain in standard notation alongside Hindi explanations.';
  }
  return 'English. Write ALL headings, explanations, steps, and answers in clear, simple, student-friendly English.';
}

function getAiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    throw new Error(
      'GEMINI_API_KEY is not configured on the server. Please set it in Settings > Secrets.'
    );
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

function sanitizeText(val: unknown, maxLen = 4000): string {
  if (typeof val !== 'string') return '';
  return val.trim().slice(0, maxLen);
}

function validateClassLevel(val: unknown): number {
  const num = Number(val);
  if (!Number.isInteger(num) || num < 1 || num > 12) {
    return 10;
  }
  return num;
}

function formatGeminiError(err: unknown): { status: number; message: string } {
  const raw = err instanceof Error ? err.message : String(err);
  if (raw.includes('GEMINI_API_KEY')) {
    return { status: 500, message: raw };
  }
  if (raw.includes('API_KEY_INVALID') || raw.includes('403') || raw.includes('PERMISSION_DENIED')) {
    return {
      status: 403,
      message: 'Gemini API key permission issue. Please verify GEMINI_API_KEY in Settings > Secrets.',
    };
  }
  if (raw.includes('RESOURCE_EXHAUSTED') || raw.includes('429')) {
    return {
      status: 429,
      message: 'AI service rate limit reached temporarily. Please wait a moment and try again.',
    };
  }
  return {
    status: 500,
    message: raw || 'Failed to generate AI response. Please try again.',
  };
}

const app = express();
app.use(express.json({ limit: '15mb' }));

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, service: 'PSEB Smart Study AI', stateless: true });
});

app.post('/api/ai/chat', async (req, res) => {
  try {
    const body = req.body ?? {};
    const language: AppLanguage =
      body.language === 'pa' || body.language === 'hi' ? body.language : 'en';
    const classLevel = validateClassLevel(body.classLevel);
    const streamName = sanitizeText(body.streamName, 80);
    const subject = sanitizeText(body.subject, 120) || 'General';
    const bookName = sanitizeText(body.bookName, 160);
    const chapter = sanitizeText(body.chapter, 200);
    const session = sanitizeText(body.session, 40) || '2026-27';
    const mode = sanitizeText(body.mode, 60) || 'personal_teacher';

    const rawMessages: ChatMessageInput[] = Array.isArray(body.messages)
      ? body.messages
          .slice(-16)
          .filter(
            (m: unknown): m is ChatMessageInput =>
              Boolean(m) &&
              typeof m === 'object' &&
              ((m as ChatMessageInput).role === 'user' ||
                (m as ChatMessageInput).role === 'model') &&
              typeof (m as ChatMessageInput).text === 'string'
          )
      : [];

    const attachmentBase64 = sanitizeText(body.attachmentBase64, 12_000_000);
    const attachmentMimeType = sanitizeText(body.attachmentMimeType, 100);

    if (attachmentBase64 && !ALLOWED_MIME_TYPES.has(attachmentMimeType)) {
      res.status(400).json({
        error: 'Unsupported file type. Please upload a JPG, PNG, WebP image or a PDF document.',
      });
      return;
    }

    if (rawMessages.length === 0 && !attachmentBase64) {
      res.status(400).json({ error: 'Please enter a question or upload an image/PDF.' });
      return;
    }

    const ai = getAiClient();
    const langInstruction = getLanguageInstruction(language);

    const systemInstruction = `You are "PSEB Smart Study AI – Your Personal Teacher", an expert, friendly school teacher aligned with the Punjab School Education Board (PSEB), Mohali, Punjab syllabus (https://www.pseb.ac.in/).

STUDENT CONTEXT:
- Academic Session: ${session}
- Class: Class ${classLevel}${streamName ? ` (${streamName} Stream)` : ''}
- Subject: ${subject}${bookName ? `\n- Textbook: ${bookName}` : ''}${chapter ? `\n- Chapter: ${chapter}` : ''}
- Mode: ${mode}
- Required Response Language: ${langInstruction}

TEACHING RULES (STRICT):
1. Do NOT just give a final answer. Teach the student step-by-step in clear, encouraging, age-appropriate language suited for Class ${classLevel}.
2. For Mathematics: show every calculation step clearly, state formulas used, verify units, and highlight the Final Answer.
3. For Science: explain underlying principles, give real-life examples, and include clean text/ASCII labelled diagrams or flow steps where helpful.
4. For Languages (Punjabi, Hindi, English): explain grammar rules, word meanings, sentence structure, and writing format clearly.
5. For Social Science / Commerce / Arts: give well-structured, point-wise answers aligned with PSEB board exam marking schemes.
6. If an image or PDF is uploaded, carefully read the question(s) in the image/PDF first, state the question clearly, and then solve it step-by-step.
7. HONESTY RULE: Never falsely claim that AI-generated solutions or practice questions are official published PSEB answer keys. If the student asks for an exact unverified textbook exercise question without providing the text/image, politely guide them on the chapter concept and invite them to paste the question or upload a photo of the page.
8. Do NOT ask for or store any personal student information (name, phone, email).`;

    const contents = rawMessages.map((msg, idx) => {
      const isLastUser = idx === rawMessages.length - 1 && msg.role === 'user';
      const parts: Array<{ text: string } | { inlineData: { mimeType: string; data: string } }> = [];
      if (isLastUser && attachmentBase64 && attachmentMimeType) {
        parts.push({
          inlineData: {
            mimeType: attachmentMimeType,
            data: attachmentBase64,
          },
        });
      }
      parts.push({ text: sanitizeText(msg.text, 4000) || 'Please solve the question in the attached file.' });
      return {
        role: msg.role,
        parts,
      };
    });

    if (contents.length === 0 && attachmentBase64 && attachmentMimeType) {
      contents.push({
        role: 'user',
        parts: [
          { inlineData: { mimeType: attachmentMimeType, data: attachmentBase64 } },
          { text: 'Please read and solve the question shown in this file step by step.' },
        ],
      });
    }

    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents,
      config: {
        systemInstruction,
      },
    });

    const replyText = response.text?.trim();
    if (!replyText) {
      res.status(502).json({ error: 'No response generated by AI. Please try rephrasing.' });
      return;
    }

    res.json({ reply: replyText });
  } catch (err) {
    const formatted = formatGeminiError(err);
    res.status(formatted.status).json({ error: formatted.message });
  }
});

async function generateMcqBatch(
  ai: GoogleGenAI,
  params: {
    classLevel: number;
    streamName: string;
    subject: string;
    bookName: string;
    chapter: string;
    topic: string;
    batchCount: number;
    batchIndex: number;
    language: AppLanguage;
  }
) {
  const langInstruction = getLanguageInstruction(params.language);
  const prompt = `Generate exactly ${params.batchCount} unique multiple-choice practice questions (MCQs) for a Punjab School Education Board (PSEB) student.
Class: Class ${params.classLevel}${params.streamName ? ` (${params.streamName})` : ''}
Subject: ${params.subject}
Textbook: ${params.bookName || 'PSEB Syllabus Textbook'}
Chapter: ${params.chapter || 'General Syllabus'}
Specific Topic Focus: ${params.topic || 'Comprehensive coverage of the selected chapter/subject'}
Batch Part: ${params.batchIndex + 1} (ensure distinct questions covering different concepts, definitions, numericals, and conceptual applications)
Language: ${langInstruction}

Requirements:
- Each question MUST have exactly 4 distinct options (A, B, C, D text without prefixing letters like "A)" inside the string).
- Provide correctIndex as an integer 0, 1, 2, or 3.
- Provide a clear, student-friendly explanation for why the correct option is right.
- Provide difficulty as "easy", "medium", or "hard".
- Note: These are AI-generated practice questions aligned with PSEB syllabus topics.`;

  const response = await ai.models.generateContent({
    model: MODEL_NAME,
    contents: prompt,
    config: {
      systemInstruction: `You are an expert PSEB curriculum question setter. Output strictly valid JSON matching the schema in ${langInstruction}.`,
      responseMimeType: 'application/json',
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            question: { type: Type.STRING, description: 'The MCQ question stem.' },
            options: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: 'Exactly 4 answer choices.',
            },
            correctIndex: {
              type: Type.INTEGER,
              description: 'Zero-based index (0 to 3) of the correct option.',
            },
            explanation: {
              type: Type.STRING,
              description: 'Step-by-step explanation of the correct answer.',
            },
            difficulty: {
              type: Type.STRING,
              description: 'easy, medium, or hard',
            },
          },
          required: ['question', 'options', 'correctIndex', 'explanation', 'difficulty'],
        },
      },
    },
  });

  const raw = (response.text ?? '[]').trim();
  const parsed = JSON.parse(raw);
  if (!Array.isArray(parsed)) return [];
  return parsed
    .filter(
      (item: unknown): item is {
        question: string;
        options: string[];
        correctIndex: number;
        explanation: string;
        difficulty?: string;
      } =>
        Boolean(item) &&
        typeof item === 'object' &&
        typeof (item as { question?: unknown }).question === 'string' &&
        Array.isArray((item as { options?: unknown }).options) &&
        (item as { options: unknown[] }).options.length === 4
    )
    .map((item) => ({
      question: item.question,
      options: item.options.map((o) => String(o)),
      correctIndex:
        Number.isInteger(item.correctIndex) && item.correctIndex >= 0 && item.correctIndex <= 3
          ? item.correctIndex
          : 0,
      explanation: String(item.explanation || ''),
      difficulty:
        item.difficulty === 'hard' || item.difficulty === 'medium' ? item.difficulty : 'easy',
    }));
}

app.post('/api/ai/mcq', async (req, res) => {
  try {
    const body = req.body ?? {};
    const language: AppLanguage =
      body.language === 'pa' || body.language === 'hi' ? body.language : 'en';
    const classLevel = validateClassLevel(body.classLevel);
    const streamName = sanitizeText(body.streamName, 80);
    const subject = sanitizeText(body.subject, 120) || 'General';
    const bookName = sanitizeText(body.bookName, 160);
    const chapter = sanitizeText(body.chapter, 200);
    const topic = sanitizeText(body.topic, 300);

    const requestedCount = Number(body.count);
    const count = [10, 20, 30, 50].includes(requestedCount) ? requestedCount : 10;

    const ai = getAiClient();

    const batchSizes = count === 50 ? [25, 25] : count === 30 ? [15, 15] : [count];
    const batches = await Promise.all(
      batchSizes.map((batchCount, batchIndex) =>
        generateMcqBatch(ai, {
          classLevel,
          streamName,
          subject,
          bookName,
          chapter,
          topic,
          batchCount,
          batchIndex,
          language,
        })
      )
    );

    const questions = batches.flat().slice(0, count);
    if (questions.length === 0) {
      res.status(502).json({ error: 'Could not generate MCQs. Please try again.' });
      return;
    }

    res.json({
      questions,
      isAiGenerated: true,
      requestedCount: count,
      generatedCount: questions.length,
    });
  } catch (err) {
    const formatted = formatGeminiError(err);
    res.status(formatted.status).json({ error: formatted.message });
  }
});

app.post('/api/ai/study-tool', async (req, res) => {
  try {
    const body = req.body ?? {};
    const language: AppLanguage =
      body.language === 'pa' || body.language === 'hi' ? body.language : 'en';
    const classLevel = validateClassLevel(body.classLevel);
    const streamName = sanitizeText(body.streamName, 80);
    const subject = sanitizeText(body.subject, 120) || 'General';
    const bookName = sanitizeText(body.bookName, 160);
    const chapter = sanitizeText(body.chapter, 200);
    const exercise = sanitizeText(body.exercise, 160);
    const topic = sanitizeText(body.topic, 300);
    const customPrompt = sanitizeText(body.customPrompt, 3000);
    const toolType = sanitizeText(body.toolType, 60);

    const attachmentBase64 = sanitizeText(body.attachmentBase64, 12_000_000);
    const attachmentMimeType = sanitizeText(body.attachmentMimeType, 100);

    if (attachmentBase64 && !ALLOWED_MIME_TYPES.has(attachmentMimeType)) {
      res.status(400).json({
        error: 'Unsupported file type. Please upload JPG, PNG, WebP, or PDF.',
      });
      return;
    }

    const ai = getAiClient();
    const langInstruction = getLanguageInstruction(language);

    const contextBlock = `PSEB Context: Class ${classLevel}${streamName ? ` (${streamName})` : ''}, Subject: ${subject}${bookName ? `, Textbook: ${bookName}` : ''}${chapter ? `, Chapter: ${chapter}` : ''}${exercise ? `, Exercise: ${exercise}` : ''}${topic ? `, Topic: ${topic}` : ''}.
Language: ${langInstruction}
Important Accuracy Policy: Never falsely present AI-generated content as official published PSEB textbook answer keys. Label practice content honestly as AI-generated study guidance aligned with PSEB syllabus topics.`;

    // Structured interactive tools
    if (toolType === 'fill_blanks') {
      const response = await ai.models.generateContent({
        model: MODEL_NAME,
        contents: `${contextBlock}\n${customPrompt ? `Student Request: ${customPrompt}\n` : ''}Create 10 high-value "Fill in the Blanks" practice questions for this chapter/topic. Use "______" for the blank in each sentence, provide the exact answer, and a brief explanation.`,
        config: {
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                sentence: { type: Type.STRING },
                answer: { type: Type.STRING },
                hint: { type: Type.STRING },
                explanation: { type: Type.STRING },
              },
              required: ['sentence', 'answer', 'hint', 'explanation'],
            },
          },
        },
      });
      res.json({
        toolType,
        structuredType: 'fill_blanks',
        items: JSON.parse((response.text ?? '[]').trim()),
        isAiGenerated: true,
      });
      return;
    }

    if (toolType === 'true_false') {
      const response = await ai.models.generateContent({
        model: MODEL_NAME,
        contents: `${contextBlock}\n${customPrompt ? `Student Request: ${customPrompt}\n` : ''}Create 10 "True or False" practice statements for this chapter/topic with the correct boolean answer and clear explanation.`,
        config: {
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                statement: { type: Type.STRING },
                isTrue: { type: Type.BOOLEAN },
                explanation: { type: Type.STRING },
              },
              required: ['statement', 'isTrue', 'explanation'],
            },
          },
        },
      });
      res.json({
        toolType,
        structuredType: 'true_false',
        items: JSON.parse((response.text ?? '[]').trim()),
        isAiGenerated: true,
      });
      return;
    }

    if (toolType === 'match_following') {
      const response = await ai.models.generateContent({
        model: MODEL_NAME,
        contents: `${contextBlock}\n${customPrompt ? `Student Request: ${customPrompt}\n` : ''}Create 8 "Match the Following" pairs (Column A term/concept and Column B matching definition/value) for this chapter/topic, plus a short explanation for each pair.`,
        config: {
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                leftItem: { type: Type.STRING },
                rightMatch: { type: Type.STRING },
                explanation: { type: Type.STRING },
              },
              required: ['leftItem', 'rightMatch', 'explanation'],
            },
          },
        },
      });
      res.json({
        toolType,
        structuredType: 'match_following',
        items: JSON.parse((response.text ?? '[]').trim()),
        isAiGenerated: true,
      });
      return;
    }

    const toolInstructions: Record<string, string> = {
      exercise_solver: `Act as a patient PSEB personal teacher. Solve the student's textbook exercise question (from the text or uploaded image/PDF) using these exact clear sections:\n1. Complete Question Statement\n2. Step-by-Step Solution (with complete math calculations or scientific reasoning)\n3. Simple Student-Friendly Explanation\n4. Final Answer\n5. Important Definitions & Formulas\n6. Related Example (and text-based labelled diagram if helpful).`,
      short_long_qa: `Create a well-organized set of Short Answer Questions (2–3 marks, 6 questions) and Long Answer Questions (5–6 marks, 4 questions) with complete, structured PSEB board-exam-style answers.`,
      important_questions: `Provide the most important exam-oriented questions for this PSEB class & chapter, grouped by 1-mark, 2–3 mark, and 5-mark categories, with crisp model answers and exam tips.`,
      very_short_qa: `Provide 12 Very Short Answer Questions (1-mark / one-word or one-sentence answers) with exact answers and brief memory cues.`,
      chapter_summary: `Write a comprehensive yet easy-to-understand Chapter Summary covering: Core Overview, Key Concepts Explained Simply, Important Definitions, Formulas/Dates/Rules, and Real-Life Connections.`,
      revision_notes: `Generate crisp Last-Minute Revision Notes using bullet points, comparison tables (in markdown), key formulas, definitions, and common exam mistakes to avoid.`,
      sample_paper: `Generate a complete PSEB-pattern Sample Question Paper (Practice Model Paper) for ${subject} Class ${classLevel} focusing on ${chapter || 'the full syllabus'}, including Section A (Objective 1-mark), Section B (Short 2–3 marks), Section C (Long 5-mark), total marks breakdown, and Answer Key / Marking Scheme at the end.`,
      practice_test: `Create a structured 30-Minute Practice Test with Section A (5 Objective Questions), Section B (4 Short Questions), and Section C (2 Long Questions), followed by a separate Answer Key & Self-Evaluation Rubric at the bottom.`,
      grammar_exercise: `Create a focused Grammar Tutor lesson and practice exercise set tailored to ${subject} (Punjabi Gurmukhi Vyakaran, Hindi Vyakaran, or English Grammar) for Class ${classLevel}. Include: Clear Grammar Rule Explanation, Examples, 10 Practice Exercises, and Complete Answers with Explanations.`,
    };

    const specificInstruction =
      toolInstructions[toolType] ||
      'Provide a structured, student-friendly PSEB study guide and practice answers.';

    const parts: Array<{ text: string } | { inlineData: { mimeType: string; data: string } }> = [];
    if (attachmentBase64 && attachmentMimeType) {
      parts.push({
        inlineData: {
          mimeType: attachmentMimeType,
          data: attachmentBase64,
        },
      });
    }
    parts.push({
      text: `${contextBlock}\n\nTask:\n${specificInstruction}\n\n${customPrompt ? `Student Question / Additional Focus:\n${customPrompt}` : ''}`,
    });

    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: { parts },
      config: {
        systemInstruction: `You are PSEB Smart Study AI, a dedicated teacher for Punjab School Education Board students (Classes 1–12). Always respond in ${langInstruction}. Use clean markdown headings, numbered steps, and tables where helpful.`,
      },
    });

    const content = response.text?.trim();
    if (!content) {
      res.status(502).json({ error: 'No content returned by AI. Please try again.' });
      return;
    }

    res.json({
      toolType,
      structuredType: 'markdown',
      content,
      isAiGenerated: true,
    });
  } catch (err) {
    const formatted = formatGeminiError(err);
    res.status(formatted.status).json({ error: formatted.message });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`PSEB Smart Study AI running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
