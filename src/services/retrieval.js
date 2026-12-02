const stopWords = new Set('a al algo con cual cuales cuando cuanto de del donde el en es esta este hay la las le lo los me mi para por que quien se si son su un una y'.split(' '));

function terms(text) {
  const words = text.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').match(/[\p{L}\p{N}]+/gu) ?? [];
  return new Set(words.filter(word => !stopWords.has(word)));
}

export function splitNote(noteId, name, text) {
  const chunks = [];
  let pending = '';
  for (const block of text.split(/\n\s*\n/)) {
    for (const part of block.match(/[\s\S]{1,1000}/g) ?? []) {
      if (pending && pending.length + part.length + 2 > 1000) {
        chunks.push(pending);
        pending = '';
      }
      pending = pending ? pending + '\n\n' + part : part;
    }
  }
  if (pending) chunks.push(pending);
  return chunks.map((content, index) => ({
    id: noteId + ':' + index,
    name,
    content,
    terms: terms(content)
  }));
}

export function retrieve(question, chunks) {
  const query = [...terms(question)];
  return chunks
    .map(chunk => ({ chunk, score: query.filter(term => chunk.terms.has(term)).length }))
    .filter(result => result.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 4)
    .map(result => result.chunk);
}
