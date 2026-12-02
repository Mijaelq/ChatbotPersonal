import { randomUUID } from 'node:crypto';
import express from 'express';
import { readMarkdown } from '../services/markdown.js';
import { splitNote } from '../services/retrieval.js';

export function notesRouter(notes, { maxNotes, maxNoteBytes }) {
  const router = express.Router();

  router.get('/', (_req, res) => {
    res.json([...notes.values()].map(({ id, name }) => ({ id, name })));
  });

  router.post('/', express.raw({ type: 'application/octet-stream', limit: maxNoteBytes }), (req, res) => {
    if (!Buffer.isBuffer(req.body)) {
      return res.status(400).json({ error: 'Selecciona un archivo Markdown con contenido.' });
    }
    if (notes.size >= maxNotes) {
      return res.status(409).json({ error: 'Llegaste al límite de notas. Quita una para cargar otra.' });
    }

    const name = req.query.name;
    let content;
    try {
      content = readMarkdown(name, req.body);
    } catch (error) {
      return res.status(400).json({ error: error.message });
    }
    const id = randomUUID();
    notes.set(id, { id, name, chunks: splitNote(id, name, content) });
    res.status(201).json({ id, name });
  });

  router.delete('/:id', (req, res) => {
    if (!notes.delete(req.params.id)) {
      return res.status(404).json({ error: 'La nota ya no está disponible.' });
    }
    res.sendStatus(204);
  });

  return router;
}
