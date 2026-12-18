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

function normalizeCards(rawText, fallbackSubject = 'Physics', fallbackChapter = 'Study Notes') {
  const cleaned = String(rawText || '')
    .trim()
    .replace(/^```json\s*/i, '')
    .replace(/^```\s*/i, '')
    .replace(/```\s*$/i, '')
    .trim();

  const parsed = JSON.parse(cleaned);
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

function formatApiError(err) {
  const status = err?.status || err?.statusCode || 500;
  const rawMessage = err?.message || 'Failed to generate flashcards with Gemini.';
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

async function streamFlashcardsToSse({ ai, res, modelParams, fallbackSubject, fallbackChapter, targetCount }) {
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
    message: 'Sending material to Gemini AI...',
  });

  try {
    const stream = await ai.interactions.create({
      ...modelParams,
      stream: true,
    });

    let fullText = '';
    let sentThinkingStage = false;
    let lastCardsFound = 0;
    let lastEmitLen = 0;

    for await (const event of stream) {
      if (res.writableEnded) break;

      if (event.event_type === 'step.delta' && event.delta) {
        if (event.delta.type === 'thought' && !sentThinkingStage) {
          sentThinkingStage = true;
          sendEvent({
            type: 'stage',
            step: 2,
            message: 'Analyzing key concepts & formulas...',
          });
        } else if (event.delta.type === 'text' && event.delta.text) {
          fullText += event.delta.text;
          const cardsFound = (fullText.match(/"title"\s*:/g) || []).length;
          if (cardsFound > lastCardsFound || fullText.length - lastEmitLen >= 350) {
            lastCardsFound = cardsFound;
            lastEmitLen = fullText.length;
            sendEvent({
              type: 'progress',
              step: 3,
              cardsFound,
              targetCount,
              message:
                cardsFound > 0
                  ? `Drafting flashcard ${Math.min(cardsFound, targetCount)} of ${targetCount}...`
                  : 'Structuring flashcards...',
            });
          }
        }
      }
    }

    sendEvent({
      type: 'stage',
      step: 4,
      message: 'Formatting LaTeX & diagrams...',
    });

    const cards = normalizeCards(fullText, fallbackSubject, fallbackChapter);
    sendEvent({ type: 'done', cards });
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
      return streamFlashcardsToSse({
        ai,
        res,
        modelParams,
        fallbackSubject: subject,
        fallbackChapter: chapter,
        targetCount: count,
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
- Set "yieldLabel" to "From Notes • High Yield" (or similar concise source label) and "testedYears" to "Uploaded Notes" (or exam years if mentioned in the material).
- Format "formula" as a crisp KaTeX-compatible LaTeX expression without outer $ signs. For conceptual or non-equation topics, express the core relationship clearly in KaTeX using \\text{...}, \\implies, or \\iff.
- Wrap any inline math or chemical symbols inside "subtitle", "variables", "trick", "deriv", and "trap" in single $...$ delimiters.
- Pick the most appropriate "diagram" from: ${ALLOWED_DIAGRAMS.join(', ')}.
- Provide a memorable key insight ("trick"), 2 concise explanation/derivation steps ("deriv"), and a common misconception/exam trap ("trap").
${notesText ? `\nAdditional User Notes / Focus:\n${notesText.slice(0, 30000)}` : ''}`;

    inputBlocks.push({
      type: 'text',
      text: instructionText,
    });

    const modelParams = {
      model: 'gemini-4-hydrogen',
      system_instruction:
        'You are an expert study coach who turns dense PDFs, textbook pages, and handwritten or typed notes into clear, exam-ready flashcards with accurate KaTeX math and sharp conceptual takeaways.',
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
      return streamFlashcardsToSse({
        ai,
        res,
        modelParams,
        fallbackSubject: subjectInput === 'Auto' ? 'Physics' : subjectInput,
        fallbackChapter: 'Study Notes',
        targetCount: count,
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

app.use(express.static(__dirname));

app.use((req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

if (!process.env.VERCEL) {
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Momentum server listening on http://0.0.0.0:${PORT}`);
  });
}

export default app;
