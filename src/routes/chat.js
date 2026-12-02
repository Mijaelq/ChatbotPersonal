import express from 'express';
import { retrieve } from '../services/retrieval.js';
import { answerQuestion } from '../services/aiProvider.js';

const insufficient = { answer: 'No encontré información suficiente en las notas cargadas.', sources: [] };

export function chatRouter(notes) {
  const router = express.Router();
  router.post('/', express.json({ limit: '16kb' }), async (req, res) => {
    const question = typeof req.body?.question === 'string' ? req.body.question.trim() : '';
    if (!question || question.length > 2000) {
      return res.status(400).json({ error: 'Escribe una pregunta de hasta 2000 caracteres.' });
    }
    const chunks = retrieve(question, [...notes.values()].flatMap(note => note.chunks));
    if (!chunks.length) return res.json(insufficient);
    try {
      const result = await answerQuestion(question, chunks);
      res.json(result.answer && result.sources.length ? result : insufficient);
    } catch (error) {
      res.status(502).json({ error: error.message });
    }
  });
  return router;
}
