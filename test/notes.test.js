import assert from 'node:assert/strict';
import test from 'node:test';
import { readMarkdown } from '../src/services/markdown.js';
import { retrieve, splitNote } from '../src/services/retrieval.js';

test('valida extensión, texto y UTF-8', () => {
  assert.equal(readMarkdown('Apuntes.MD', Buffer.from('# Física\r\n Energía')), '# Física\n Energía');
  assert.throws(() => readMarkdown('apuntes.txt', Buffer.from('dato')), /extensión/);
  assert.throws(() => readMarkdown('apuntes.md', Buffer.from([255])), /UTF-8/);
  assert.throws(() => readMarkdown('apuntes.md', Buffer.from(' ')), /contener texto/);
});

test('divide notas largas sin perder texto ni referencia al archivo', () => {
  const content = 'a'.repeat(2010);
  const fragments = splitNote('1', 'nota.md', content);
  assert.deepEqual(fragments.map(item => item.content.length), [1000, 1000, 10]);
  assert.equal(fragments.map(item => item.content).join(''), content);
  assert.ok(fragments.every(item => item.name === 'nota.md'));
});

test('ordena coincidencias, normaliza tildes y omite preguntas sin evidencia', () => {
  const chunks = [
    ...splitNote('1', 'biologia.md', 'La célula tiene membrana.'),
    ...splitNote('2', 'organelos.md', 'El núcleo de la célula contiene ADN.')
  ];
  assert.equal(retrieve('¿Qué contiene el nucleo de la celula?', chunks)[0].name, 'organelos.md');
  assert.deepEqual(retrieve('¿Qué es la gravedad?', chunks), []);
});
