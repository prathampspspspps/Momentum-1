import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function loadEnvFiles() {
  for (const fileName of ['.env', '.env.local']) {
    const filePath = path.join(__dirname, fileName);
    if (fs.existsSync(filePath) && typeof process.loadEnvFile === 'function') {
      try {
        process.loadEnvFile(filePath);
      } catch {
        // Ignore malformed or unreadable env files
      }
    }
  }
}

loadEnvFiles();

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(express.json({ limit: '25mb' }));

const ALLOWED_DIAGRAMS = [
  'rolling_incline',
  'sphere_moi',
  'orbit_gravity',
  'charged_sphere',
  'gauss_cavity',
  'capacitor_dielectric',
  'magnetic_loop',
  'rotating_rod',
  'lcr_resonance',
  'optics_lens',
  'ydse_slab',
  'bohr_modern',
  'definite_integral',
  'two_parabolas',
  'parabola_chord',
  'hyperbola_asym',
  'line_reflection',
  'skew_lines',
  'complex_rotation',
  'chem_kinetics',
  'cfse_splitting',
  'organic_mech',
  'phenol_ring',
  'thermo_pv',
  'wheatstone_bridge',
  'shm_spring',
  'fluid_bernoulli',
  'wave_doppler',
  'ellipse_foci',
  'titration_curve',
];

const FLASHCARD_SCHEMA = {
  type: 'object',
  properties: {
    cards: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          subject: { type: 'string', description: 'Subject name (Physics, Mathematics, Chemistry, or topic subject)' },
          chapter: { type: 'string', description: 'Concise chapter or topic name' },
          yieldLabel: { type: 'string', description: 'Short badge label such as High-Yield (JEE Main) or From Notes • Key Concept' },
          title: { type: 'string', description: 'Concise editorial flashcard title' },
          subtitle: { type: 'string', description: 'One-line context or conditions; wrap inline math in $...$' },
          formula: { type: 'string', description: 'Primary KaTeX-compatible LaTeX formula or structured key relation without outer $ signs' },
          variables: {
            type: 'array',
            items: { type: 'string' },
            description: '2 to 3 short bullet strings defining key symbols or takeaways (inline math in $...$)',
          },
          diagram: {
            type: 'string',
            description: `One of: ${ALLOWED_DIAGRAMS.join(', ')}`,
          },
          testedYears: { type: 'string', description: 'Exam years or source note, e.g. 2024, 2022 or Uploaded Notes' },
          difficulty: { type: 'string', description: 'Easy-Medium, Medium, Medium-Hard, or Hard' },
          trick: { type: 'string', description: 'Fast memory hook, 10-second shortcut, or core intuition (inline math in $...$)' },
          deriv: {
            type: 'array',
            items: { type: 'string' },
            description: '2 concise derivation, mechanism, or explanation steps (inline math in $...$)',
          },
          trap: { type: 'string', description: 'Common exam trap, edge case, or misconception to avoid (inline math in $...$)' },
        },
        required: [
          'subject',
          'chapter',
          'yieldLabel',
          'title',
          'subtitle',
          'formula',
          'variables',
          'diagram',
          'testedYears',
          'difficulty',
          'trick',
          'deriv',
          'trap',
        ],
      },
    },
  },
  required: ['cards'],
};

const CBT_TEST_SCHEMA = {
  type: 'object',
  properties: {
    title: { type: 'string', description: 'Concise mock test title' },
    description: { type: 'string', description: 'One-line test description' },
    questions: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          subject: { type: 'string', description: 'Physics, Chemistry, or Mathematics' },
          chapter: { type: 'string', description: 'Concise chapter name' },
          type: { type: 'string', description: 'mcq or numerical' },
          difficulty: { type: 'string', description: 'Easy, Medium, or Hard' },
          stem: { type: 'string', description: 'Full question text with inline KaTeX math wrapped in $...$ and block math in $$...$$' },
          options: {
            type: 'array',
            items: {
              type: 'object',
              properties: {
                key: { type: 'string', description: 'A, B, C, or D' },
                text: { type: 'string', description: 'Option content with inline math in $...$' },
              },
              required: ['key', 'text'],
            },
            description: '4 options A-D for mcq; empty array for numerical',
          },
          correctOption: { type: 'string', description: 'A, B, C, or D for mcq; empty string for numerical' },
          correctNumerical: { type: 'string', description: 'Exact numeric value string for numerical questions; empty string for mcq' },
          solution: { type: 'string', description: 'Clear step-by-step solution with inline math in $...$' },
          shortcutTip: { type: 'string', description: 'Fast 10-second insight or core formula (inline math in $...$)' },
          trap: { type: 'string', description: 'Common exam mistake or sign trap (inline math in $...$)' },
          keyFormula: { type: 'string', description: 'Primary KaTeX formula without outer $ signs' },
        },
        required: [
          'subject',
          'chapter',
          'type',
          'difficulty',
          'stem',
          'options',
          'correctOption',
          'correctNumerical',
          'solution',
          'shortcutTip',
          'trap',
          'keyFormula',
        ],
      },
    },
  },
  required: ['title', 'questions'],
};

function getGeminiClient() {
  loadEnvFiles();
  const apiKey = (process.env.GEMINI_API_KEY || process.env.API_KEY || '').trim();
  if (!apiKey) {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });
}

async function createInteractionWithRetry(ai, params, maxRetries = 2) {
  let lastErr;
  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      return await ai.interactions.create(params);
    } catch (err) {
      lastErr = err;
      const status = err?.status || err?.statusCode || 500;
      const retryable = status === 429 || status >= 500;
      if (!retryable || attempt === maxRetries) {
        throw err;
      }
      await new Promise((r) => setTimeout(r, 600 * Math.pow(2, attempt)));
    }
  }
  throw lastErr;
}

function stripJsonFence(rawText) {
  return String(rawText || '')
    .trim()
    .replace(/^```json\s*/i, '')
    .replace(/^```\s*/i, '')
    .replace(/```\s*$/i, '')
    .trim();
}

function normalizeCards(rawText, fallbackSubject = 'Physics', fallbackChapter = 'Study Notes') {
  const parsed = JSON.parse(stripJsonFence(rawText));
  const cards = Array.isArray(parsed) ? parsed : parsed?.cards;
  if (!Array.isArray(cards) || cards.length === 0) {
    throw new Error('Gemini returned an empty or unexpected flashcard structure.');
  }

  return cards.map((card) => ({
    subject: card.subject || fallbackSubject,
    chapter: card.chapter || fallbackChapter,
    yieldLabel: card.yieldLabel || 'AI Notes • High Yield',
    title: card.title || 'Key Concept',
    subtitle: card.subtitle || '',
    formula: card.formula || '\\text{Key Concept Summary}',
    variables: Array.isArray(card.variables) ? card.variables.slice(0, 4) : [],
    diagram: ALLOWED_DIAGRAMS.includes(card.diagram) ? card.diagram : 'definite_integral',
    testedYears: card.testedYears || 'Study Notes',
    difficulty: card.difficulty || 'Medium',
    trick: card.trick || '',
    deriv: Array.isArray(card.deriv) ? card.deriv : [String(card.deriv || '')],
    trap: card.trap || '',
  }));
}

function normalizeTest(rawText, defaults = {}) {
  const parsed = JSON.parse(stripJsonFence(rawText));
  const rawQuestions = Array.isArray(parsed?.questions) ? parsed.questions : [];
  if (rawQuestions.length === 0) {
    throw new Error('Gemini returned no questions for this test.');
  }

  const nowId = `cbt_${Date.now()}`;
  const questions = rawQuestions.map((q, idx) => {
    const isNumerical = String(q.type || '').toLowerCase() === 'numerical';
    const validOptions =
      !isNumerical && Array.isArray(q.options) && q.options.length >= 2
        ? q.options.slice(0, 4).map((opt, optIdx) => ({
            key: String(opt?.key || ['A', 'B', 'C', 'D'][optIdx]).toUpperCase().slice(0, 1),
            text: String(opt?.text || ''),
          }))
        : [];

    const subject = ['Physics', 'Chemistry', 'Mathematics'].includes(q.subject)
      ? q.subject
      : defaults.subject || 'Physics';

    return {
      id: `${nowId}_q${idx + 1}`,
      subject,
      chapter: String(q.chapter || defaults.chapter || 'Mixed Topics'),
      type: isNumerical ? 'numerical' : 'mcq',
      difficulty: ['Easy', 'Medium', 'Hard'].includes(q.difficulty) ? q.difficulty : 'Medium',
      marksPositive: 4,
      marksNegative: isNumerical ? 0 : 1,
      stem: String(q.stem || 'Question stem missing.'),
      options: validOptions,
      correctOption: !isNumerical ? String(q.correctOption || 'A').toUpperCase().slice(0, 1) : undefined,
      correctNumerical: isNumerical ? String(q.correctNumerical ?? '0').trim() : undefined,
      solution: String(q.solution || 'Review the governing formula and substitute the given parameters carefully.'),
      shortcutTip: String(q.shortcutTip || ''),
      trap: String(q.trap || ''),
      keyFormula: String(q.keyFormula || ''),
    };
  });

  const subjectSet = Array.from(new Set(questions.map((q) => q.subject)));

  return {
    id: nowId,
    title: String(parsed?.title || defaults.title || 'Custom JEE Mock Test'),
    category: defaults.category || 'Custom',
    description: String(
      parsed?.description || defaults.description || `${questions.length} AI-generated JEE questions ready in NTA CBT format.`
    ),
    subjects: subjectSet,
    durationMinutes: Math.max(5, Math.min(180, Number(defaults.durationMinutes) || Math.max(15, questions.length * 2))),
    markingScheme: '+4 / -1 (MCQ), +4 / 0 (Numerical)',
    sourceLabel: defaults.sourceLabel || 'AI Generated',
    createdAt: new Date().toISOString(),
    questions,
  };
}

function formatApiError(err) {
  const status = err?.status || err?.statusCode || 500;
  const rawMessage = err?.message || 'Failed to generate content with Gemini.';
  if (status === 400 || status === 403 || rawMessage.includes('API_KEY_INVALID') || rawMessage.includes('PERMISSION_DENIED')) {
    return {
      status,
      error: `Gemini API authentication failed (${rawMessage}). Please verify GEMINI_API_KEY in Settings > Secrets.`,
    };
  }
  if (status === 429 || rawMessage.includes('RESOURCE_EXHAUSTED')) {
    return {
      status: 429,
      error: 'Gemini API rate limit reached. Please wait a moment and try again.',
    };
  }
  return { status, error: rawMessage };
}

async function streamToSse({ ai, res, modelParams, itemMarker, targetCount, noun, onDone }) {
  res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
  res.setHeader('Cache-Control', 'no-cache, no-transform');
  res.setHeader('Connection', 'keep-alive');
  res.flushHeaders?.();

  const sendEvent = (payload) => {
    if (!res.writableEnded) {
      res.write(`data: ${JSON.stringify(payload)}\n\n`);
    }
  };

  sendEvent({
    type: 'stage',
    step: 1,
    message: `Sending material to Gemini AI...`,
  });

  try {
    const stream = await ai.interactions.create({
      ...modelParams,
      stream: true,
    });

    let fullText = '';
    let sentThinkingStage = false;
    let lastItemsFound = 0;
    let lastEmitLen = 0;

    for await (const event of stream) {
      if (res.writableEnded) break;

      if (event.event_type === 'step.delta' && event.delta) {
        if (event.delta.type === 'thought' && !sentThinkingStage) {
          sentThinkingStage = true;
          sendEvent({
            type: 'stage',
            step: 2,
            message: noun === 'question' ? 'Extracting & solving JEE problems...' : 'Analyzing key concepts & formulas...',
          });
        } else if (event.delta.type === 'text' && event.delta.text) {
          fullText += event.delta.text;
          const itemsFound = (fullText.match(itemMarker) || []).length;
          if (itemsFound > lastItemsFound || fullText.length - lastEmitLen >= 350) {
            lastItemsFound = itemsFound;
            lastEmitLen = fullText.length;
            sendEvent({
              type: 'progress',
              step: 3,
              cardsFound: itemsFound,
              targetCount,
              message:
                itemsFound > 0
                  ? `Drafting ${noun} ${Math.min(itemsFound, targetCount)} of ${targetCount}...`
                  : `Structuring ${noun}s...`,
            });
          }
        }
      }
    }

    sendEvent({
      type: 'stage',
      step: 4,
      message: 'Formatting LaTeX equations & verifying answers...',
    });

    const payload = onDone(fullText);
    sendEvent({ type: 'done', ...payload });
    res.end();
  } catch (err) {
    console.error('Streaming generation error:', err);
    const formatted = formatApiError(err);
    sendEvent({ type: 'error', error: formatted.error });
    res.end();
  }
}

app.post('/api/cards/generate-topic', async (req, res) => {
  try {
    const subject = String(req.body?.subject || 'Physics').trim();
    const chapter = String(req.body?.chapter || '').trim();
    const count = Math.min(12, Math.max(1, Number(req.body?.count) || 3));
    const wantsStream =
      req.body?.stream === true ||
      String(req.headers.accept || '').includes('text/event-stream');

    if (!chapter) {
      return res.status(400).json({ error: 'Please enter a chapter or topic name.' });
    }

    const ai = getGeminiClient();
    if (!ai) {
      return res.status(503).json({
        error: 'GEMINI_API_KEY is not configured yet. Please add GEMINI_API_KEY in the Settings > Secrets panel.',
      });
    }

    const prompt = `Generate ${count} authentic, high-yield JEE Main & Advanced revision flashcards for Subject: "${subject}", Chapter: "${chapter}".
Guidelines:
- Make "formula" a crisp KaTeX-compatible LaTeX expression (without surrounding $ signs).
- Wrap any inline math inside "subtitle", "variables", "trick", "deriv", and "trap" in single $...$ delimiters.
- Pick the most fitting "diagram" from: ${ALLOWED_DIAGRAMS.join(', ')}.
- Ensure every card includes a practical 10-second shortcut/intuition ("trick"), 2 concise derivation/mechanism steps ("deriv"), and a realistic exam trap ("trap").`;

    const modelParams = {
      model: 'gemini-4-hydrogen',
      system_instruction:
        'You are an expert JEE Main & Advanced educator creating crisp, accurate, high-yield study flashcards formatted with KaTeX LaTeX.',
      input: prompt,
      generation_config: { thinking_level: 'low' },
      store: false,
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema: FLASHCARD_SCHEMA,
      },
    };

    if (wantsStream) {
      return streamToSse({
        ai,
        res,
        modelParams,
        itemMarker: /"title"\s*:/g,
        targetCount: count,
        noun: 'flashcard',
        onDone: (fullText) => ({ cards: normalizeCards(fullText, subject, chapter) }),
      });
    }

    const interaction = await createInteractionWithRetry(ai, modelParams);
    const cards = normalizeCards(interaction.output_text, subject, chapter);
    res.json({ cards });
  } catch (err) {
    console.error('Topic generation error:', err);
    const formatted = formatApiError(err);
    res.status(formatted.status).json({ error: formatted.error });
  }
});

app.post('/api/cards/generate-from-notes', async (req, res) => {
  try {
    const subjectInput = String(req.body?.subject || 'Auto').trim();
    const count = Math.min(15, Math.max(1, Number(req.body?.count) || 5));
    const notesText = String(req.body?.notesText || '').trim();
    const file = req.body?.file;
    const wantsStream =
      req.body?.stream === true ||
      String(req.headers.accept || '').includes('text/event-stream');

    const hasFile = Boolean(file && file.dataBase64 && file.mimeType);
    if (!hasFile && !notesText) {
      return res.status(400).json({ error: 'Please upload a PDF/notes file or paste your notes.' });
    }

    const ai = getGeminiClient();
    if (!ai) {
      return res.status(503).json({
        error: 'GEMINI_API_KEY is not configured yet. Please add GEMINI_API_KEY in the Settings > Secrets panel.',
      });
    }
    const inputBlocks = [];

    if (hasFile) {
      const mime = String(file.mimeType).toLowerCase();
      const base64 = String(file.dataBase64).replace(/^data:[^;]+;base64,/, '');

      if (mime === 'application/pdf') {
        inputBlocks.push({
          type: 'document',
          mime_type: 'application/pdf',
          data: base64,
        });
      } else if (mime.startsWith('image/')) {
        inputBlocks.push({
          type: 'image',
          mime_type: mime,
          data: base64,
        });
      } else {
        const decodedText = Buffer.from(base64, 'base64').toString('utf-8');
        inputBlocks.push({
          type: 'text',
          text: `Uploaded file (${file.name || 'notes.txt'}):\n${decodedText.slice(0, 60000)}`,
        });
      }
    }

    const subjectDirective =
      subjectInput === 'Auto'
        ? 'Infer the best matching subject (prefer "Physics", "Mathematics", or "Chemistry" if STEM-related, otherwise use the concise subject name).'
        : `Use "${subjectInput}" as the card "subject".`;

    const instructionText = `Analyze the provided study material (PDF, image, and/or text notes) and distill the most important concepts, formulas, theorems, mechanisms, or facts into ${count} high-yield revision flashcards.

Requirements:
- ${subjectDirective}
- Extract a clear "chapter" name from the material.
- Set "yieldLabel" to "From Notes • High Yield" and "testedYears" to "Uploaded Notes".
- Format "formula" as a crisp KaTeX-compatible LaTeX expression without outer $ signs.
- Wrap any inline math or chemical symbols inside "subtitle", "variables", "trick", "deriv", and "trap" in single $...$ delimiters.
- Pick the most appropriate "diagram" from: ${ALLOWED_DIAGRAMS.join(', ')}.
- Provide a memorable key insight ("trick"), 2 concise explanation/derivation steps ("deriv"), and a common misconception/exam trap ("trap").
${notesText ? `\nAdditional User Notes / Focus:\n${notesText.slice(0, 30000)}` : ''}`;

    inputBlocks.push({ type: 'text', text: instructionText });

    const modelParams = {
      model: 'gemini-4-hydrogen',
      system_instruction:
        'You are an expert study coach who turns dense PDFs, textbook pages, and handwritten or typed notes into clear, exam-ready flashcards with accurate KaTeX math.',
      input: inputBlocks,
      generation_config: { thinking_level: 'low' },
      store: false,
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema: FLASHCARD_SCHEMA,
      },
    };

    if (wantsStream) {
      return streamToSse({
        ai,
        res,
        modelParams,
        itemMarker: /"title"\s*:/g,
        targetCount: count,
        noun: 'flashcard',
        onDone: (fullText) => ({
          cards: normalizeCards(
            fullText,
            subjectInput === 'Auto' ? 'Physics' : subjectInput,
            'Study Notes'
          ),
        }),
      });
    }

    const interaction = await createInteractionWithRetry(ai, modelParams);
    const cards = normalizeCards(
      interaction.output_text,
      subjectInput === 'Auto' ? 'Physics' : subjectInput,
      'Study Notes'
    );
    res.json({ cards });
  } catch (err) {
    console.error('PDF/Notes generation error:', err);
    const formatted = formatApiError(err);
    res.status(formatted.status).json({ error: formatted.error });
  }
});

app.post('/api/cbt/generate-from-pdf', async (req, res) => {
  try {
    const file = req.body?.file;
    const notesText = String(req.body?.notesText || '').trim();
    const title = String(req.body?.title || '').trim();
    const subjectHint = String(req.body?.subject || 'Auto').trim();
    const count = Math.min(25, Math.max(3, Number(req.body?.count) || 10));
    const durationMinutes = Math.min(180, Math.max(5, Number(req.body?.durationMinutes) || count * 2));
    const wantsStream =
      req.body?.stream === true ||
      String(req.headers.accept || '').includes('text/event-stream');

    const hasFile = Boolean(file && file.dataBase64 && file.mimeType);
    if (!hasFile && !notesText) {
      return res.status(400).json({ error: 'Please upload a question paper PDF/image or paste questions.' });
    }

    const ai = getGeminiClient();
    if (!ai) {
      return res.status(503).json({
        error: 'GEMINI_API_KEY is not configured yet. Please add GEMINI_API_KEY in the Settings > Secrets panel.',
      });
    }

    const inputBlocks = [];
    if (hasFile) {
      const mime = String(file.mimeType).toLowerCase();
      const base64 = String(file.dataBase64).replace(/^data:[^;]+;base64,/, '');
      if (mime === 'application/pdf') {
        inputBlocks.push({ type: 'document', mime_type: 'application/pdf', data: base64 });
      } else if (mime.startsWith('image/')) {
        inputBlocks.push({ type: 'image', mime_type: mime, data: base64 });
      } else {
        const decodedText = Buffer.from(base64, 'base64').toString('utf-8');
        inputBlocks.push({
          type: 'text',
          text: `Uploaded question paper (${file.name || 'paper.txt'}):\n${decodedText.slice(0, 80000)}`,
        });
      }
    }

    inputBlocks.push({
      type: 'text',
      text: `Parse the provided question paper (PDF, image, or text) into an interactive NTA-style JEE Computer-Based Test containing up to ${count} questions.
If the document contains fewer questions, parse all of them accurately. If it contains lecture notes instead of MCQs, create ${count} authentic JEE-level questions testing that material.

Requirements:
- ${subjectHint === 'Auto' ? 'Assign each question to Physics, Chemistry, or Mathematics accurately.' : `Assign subject primarily to "${subjectHint}".`}
- ${title ? `Use title: "${title}".` : 'Generate a crisp, descriptive test title.'}
- Wrap all math and chemical formulas inside "stem", "options.text", "solution", "shortcutTip", and "trap" with single $...$ delimiters.
- Set "keyFormula" to a crisp KaTeX formula without outer $ signs.
- For MCQ questions, set type="mcq", provide 4 options (key A, B, C, D), and set correctOption to the exact verified key.
- For Numerical value questions, set type="numerical", options=[], correctOption="", and correctNumerical to the exact numerical answer.
- Double check your arithmetic and sign conventions so every solution and correct answer is exact.
${notesText ? `\nAdditional instructions or pasted paper text:\n${notesText.slice(0, 40000)}` : ''}`,
    });

    const modelParams = {
      model: 'gemini-4-hydrogen',
      system_instruction:
        'You are an expert JEE examiner and paper setter. Parse and construct accurate NTA-format Physics, Chemistry, and Mathematics questions with exact KaTeX typesetting and verified step-by-step solutions.',
      input: inputBlocks,
      generation_config: { thinking_level: 'low' },
      store: false,
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema: CBT_TEST_SCHEMA,
      },
    };

    const defaults = {
      title: title || (file?.name ? file.name.replace(/\.[^.]+$/, '') : 'Parsed PDF Test'),
      category: 'PDF Parsed',
      subject: subjectHint === 'Auto' ? 'Physics' : subjectHint,
      durationMinutes,
      sourceLabel: file?.name ? `PDF • ${file.name}` : 'Parsed Paper',
    };

    if (wantsStream) {
      return streamToSse({
        ai,
        res,
        modelParams,
        itemMarker: /"stem"\s*:/g,
        targetCount: count,
        noun: 'question',
        onDone: (fullText) => ({ test: normalizeTest(fullText, defaults) }),
      });
    }

    const interaction = await createInteractionWithRetry(ai, modelParams);
    const test = normalizeTest(interaction.output_text, defaults);
    res.json({ test });
  } catch (err) {
    console.error('CBT PDF generation error:', err);
    const formatted = formatApiError(err);
    res.status(formatted.status).json({ error: formatted.error });
  }
});

app.post('/api/cbt/generate-custom', async (req, res) => {
  try {
    const subject = String(req.body?.subject || 'Mixed').trim();
    const chapter = String(req.body?.chapter || '').trim();
    const difficulty = String(req.body?.difficulty || 'JEE Main').trim();
    const count = Math.min(25, Math.max(3, Number(req.body?.count) || 10));
    const durationMinutes = Math.min(180, Math.max(5, Number(req.body?.durationMinutes) || count * 2));
    const includeNumerical = req.body?.includeNumerical !== false;
    const title = String(req.body?.title || '').trim();
    const wantsStream =
      req.body?.stream === true ||
      String(req.headers.accept || '').includes('text/event-stream');

    const ai = getGeminiClient();
    if (!ai) {
      return res.status(503).json({
        error: 'GEMINI_API_KEY is not configured yet. Please add GEMINI_API_KEY in the Settings > Secrets panel.',
      });
    }

    const scopeText =
      subject === 'Mixed'
        ? 'a balanced mix of Physics, Chemistry, and Mathematics'
        : `Subject: "${subject}"${chapter ? `, Chapter/Topic: "${chapter}"` : ' (high-yield chapters)'}`;

    const modelParams = {
      model: 'gemini-4-hydrogen',
      system_instruction:
        'You are an expert JEE Main & Advanced paper setter creating realistic, error-free NTA-format Computer-Based Test questions with verified solutions and crisp KaTeX math.',
      input: `Generate a ${count}-question JEE CBT mock test covering ${scopeText}.
Target difficulty: ${difficulty}.
Question mix: ${includeNumerical ? 'Roughly 80% single-correct MCQ and 20% Numerical value questions.' : '100% single-correct MCQ questions.'}
${title ? `Test title: "${title}".` : 'Create a sharp editorial title for this mock test.'}

Strict rules:
- Verify every calculation thoroughly so the answer key matches the step-by-step solution.
- Wrap all math/chemical expressions inside "stem", "options.text", "solution", "shortcutTip", and "trap" in single $...$ delimiters.
- Provide a clean "keyFormula" without outer $ signs.
- Include realistic distractors reflecting common JEE sign, factor-of-2, or unit mistakes.`,
      generation_config: { thinking_level: 'low' },
      store: false,
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema: CBT_TEST_SCHEMA,
      },
    };

    const defaults = {
      title: title || `${subject}${chapter ? `: ${chapter}` : ' Full Revision Mock'}`,
      category: 'Custom Mock',
      subject: subject === 'Mixed' ? 'Physics' : subject,
      chapter: chapter || 'High-Yield Topics',
      durationMinutes,
      sourceLabel: `${difficulty} • Custom`,
    };

    if (wantsStream) {
      return streamToSse({
        ai,
        res,
        modelParams,
        itemMarker: /"stem"\s*:/g,
        targetCount: count,
        noun: 'question',
        onDone: (fullText) => ({ test: normalizeTest(fullText, defaults) }),
      });
    }

    const interaction = await createInteractionWithRetry(ai, modelParams);
    const test = normalizeTest(interaction.output_text, defaults);
    res.json({ test });
  } catch (err) {
    console.error('Custom CBT generation error:', err);
    const formatted = formatApiError(err);
    res.status(formatted.status).json({ error: formatted.error });
  }
});

const wallpaperDir = path.join(__dirname, 'uploads', 'wallpapers');
const wallpaperManifestPath = path.join(wallpaperDir, 'index.json');

function ensureWallpaperStore() {
  if (!fs.existsSync(wallpaperDir)) fs.mkdirSync(wallpaperDir, { recursive: true });
  if (!fs.existsSync(wallpaperManifestPath)) fs.writeFileSync(wallpaperManifestPath, '[]', 'utf-8');
}

function readWallpaperManifest() {
  ensureWallpaperStore();
  try {
    const raw = fs.readFileSync(wallpaperManifestPath, 'utf-8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function checkAdminPasscode(req) {
  const configured = (process.env.ADMIN_PASSCODE || process.env.VITE_ADMIN_PASSCODE || '').trim();
  if (!configured) return true;
  const provided = String(req.headers['x-admin-passcode'] || '').trim();
  return provided === configured;
}

app.use('/uploads/wallpapers', express.static(wallpaperDir));

app.get('/api/wallpapers', (req, res) => {
  res.json({ wallpapers: readWallpaperManifest() });
});

app.post('/api/wallpapers', (req, res) => {
  if (!checkAdminPasscode(req)) {
    return res.status(403).json({ error: 'Invalid admin passcode.' });
  }
  const mimeType = String(req.body?.mimeType || '').toLowerCase();
  const dataBase64 = String(req.body?.dataBase64 || '');
  const extMap = { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp' };
  const ext = extMap[mimeType];
  if (!ext || !dataBase64) {
    return res.status(400).json({ error: 'Provide a valid JPG, PNG, or WEBP image.' });
  }

  const rawBase64 = dataBase64.replace(/^data:[^;]+;base64,/, '');
  const buffer = Buffer.from(rawBase64, 'base64');
  if (buffer.length > 10 * 1024 * 1024) {
    return res.status(413).json({ error: 'Wallpaper image exceeds 10 MB limit.' });
  }

  ensureWallpaperStore();
  const id = String(req.body?.id || `wp_${Date.now()}`).replace(/[^a-zA-Z0-9_-]/g, '');
  const fileName = `${id}.${ext}`;
  fs.writeFileSync(path.join(wallpaperDir, fileName), buffer);

  const item = {
    id,
    name: String(req.body?.name || 'Custom Wallpaper').slice(0, 48),
    subtitle: 'Custom uploaded wallpaper',
    url: `/uploads/wallpapers/${fileName}`,
    previewGradient: 'linear-gradient(135deg, #1E293B 0%, #334155 100%)',
    accentHex: '#FFFFFF',
    isCustom: true,
    createdAt: new Date().toISOString(),
  };

  const list = [item, ...readWallpaperManifest().filter((w) => w.id !== id)];
  fs.writeFileSync(wallpaperManifestPath, JSON.stringify(list, null, 2), 'utf-8');
  res.json({ wallpaper: item });
});

app.delete('/api/wallpapers/:id', (req, res) => {
  if (!checkAdminPasscode(req)) {
    return res.status(403).json({ error: 'Invalid admin passcode.' });
  }
  const targetId = String(req.params.id || '').replace(/[^a-zA-Z0-9_-]/g, '');
  const list = readWallpaperManifest();
  const found = list.find((w) => w.id === targetId);
  if (found?.url) {
    const filePath = path.join(wallpaperDir, path.basename(found.url));
    if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
  }
  const next = list.filter((w) => w.id !== targetId);
  fs.writeFileSync(wallpaperManifestPath, JSON.stringify(next, null, 2), 'utf-8');
  res.json({ ok: true });
});

const distPath = path.join(__dirname, 'dist');
const isProd = process.env.NODE_ENV === 'production' || Boolean(process.env.VERCEL);

async function startServer() {
  if (!isProd && !process.env.VERCEL) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(distPath));
    app.use((req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  if (!process.env.VERCEL) {
    app.listen(PORT, '0.0.0.0', () => {
      console.log(`Momentum server listening on http://0.0.0.0:${PORT}`);
    });
  }
}

startServer();

export default app;
