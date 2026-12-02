import { TextDecoder } from 'node:util';

export function readMarkdown(name, bytes) {
  if (typeof name !== 'string' || name.length > 255 || /[\\/\x00-\x1f]/.test(name) || !/\.md$/i.test(name)) {
    throw new Error('Selecciona un archivo con extensión .md y un nombre válido.');
  }

  let text;
  try {
    text = new TextDecoder('utf-8', { fatal: true }).decode(bytes).replace(/\r\n?/g, '\n').trim();
  } catch {
    throw new Error('Guarda el archivo Markdown en UTF-8 y vuelve a cargarlo.');
  }
  if (!text || text.includes('\0')) {
    throw new Error('El archivo debe contener texto Markdown.');
  }
  return text;
}
