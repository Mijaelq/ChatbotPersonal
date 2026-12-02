import express from 'express';
import { fileURLToPath } from 'node:url';
import { notesRouter } from './routes/notes.js';
import { chatRouter } from './routes/chat.js';

function positiveInteger(name, fallback, max) {
  const value = Number(process.env[name] ?? fallback);
  if (!Number.isSafeInteger(value) || value < 1 || value > max) {
    throw new Error(name + ' debe ser un entero entre 1 y ' + max + '.');
  }
  return value;
}

const port = positiveInteger('PORT', 3000, 65535);
const limits = {
  maxNotes: positiveInteger('MAX_NOTES', 20, 200),
  maxNoteBytes: positiveInteger('MAX_NOTE_BYTES', 131072, 1048576)
};
const app = express();
const notes = new Map();
app.disable('x-powered-by');

// Mantiene el servicio personal en loopback y valida el host de las peticiones.
app.use((req, res, next) => {
  if (!['localhost', '127.0.0.1'].includes(req.hostname)) {
    return res.status(403).json({ error: 'Accede a la aplicación desde localhost.' });
  }
  const origin = req.get('Origin');
  if (origin && origin !== 'http://' + req.get('Host')) {
    return res.status(403).json({ error: 'Origen de solicitud inválido.' });
  }
  next();
});
app.use('/api/notes', notesRouter(notes, limits));
app.use('/api/chat', chatRouter(notes));
app.use(express.static(fileURLToPath(new URL('../public/', import.meta.url))));
app.use((_req, res) => res.status(404).json({ error: 'Ruta no encontrada.' }));
app.use((error, _req, res, next) => {
  if (res.headersSent) return next(error);
  if (error.status === 413) return res.status(413).json({ error: 'La solicitud supera el tamaño permitido.' });
  if (error.status === 400) return res.status(400).json({ error: 'La solicitud tiene un formato inválido.' });
  res.status(500).json({ error: 'Ocurrió un error interno.' });
});
app.listen(port, '127.0.0.1', () => {
  console.log('DEVAPP disponible en http://127.0.0.1:' + port);
});
