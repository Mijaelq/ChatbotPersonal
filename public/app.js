const byId = id => document.getElementById(id);
const notesList = byId('notes');
const upload = byId('upload');
const files = byId('files');
const ask = byId('ask');
const question = byId('question');
const send = byId('send');
const messages = byId('messages');

let notes = [];
let busy = false;

async function request(path, options) {
  let response;
  try {
    response = await fetch(path, options);
  } catch {
    throw new Error('No se pudo conectar con el servidor local.');
  }
  if (response.status === 204) return;
  const body = await response.json();
  if (!response.ok) throw new Error(body.error);
  return body;
}

function syncControls() {
  files.disabled = busy;
  upload.querySelector('button').disabled = busy;
  byId('reload-notes').disabled = busy;
  question.disabled = send.disabled = busy || notes.length === 0;
  notesList.querySelectorAll('button').forEach(button => { button.disabled = busy; });
}

function renderNotes() {
  notesList.replaceChildren();
  for (const note of notes) {
    const row = document.createElement('li');
    const label = document.createElement('span');
    const remove = document.createElement('button');
    label.textContent = note.name;
    remove.textContent = 'Quitar';
    remove.setAttribute('aria-label', 'Quitar ' + note.name);
    remove.addEventListener('click', async () => {
      await run('notes', 'Quitando nota…', async () => {
        await request('/api/notes/' + note.id, { method: 'DELETE' });
        notes = notes.filter(item => item.id !== note.id);
        renderNotes();
      });
      if (!remove.isConnected) files.focus();
    });
    row.append(label, remove);
    notesList.append(row);
  }

  byId('notes-empty').hidden = notes.length > 0;
  byId('welcome').textContent = notes.length
    ? 'Haz una pregunta sobre tus notas cargadas.'
    : 'Carga una nota .md para hacer preguntas sobre su contenido.';
  syncControls();
}

async function run(area, message, action) {
  if (busy) return;
  const status = byId(area + '-status');
  const error = byId(area + '-error');
  busy = true;
  status.textContent = message;
  error.textContent = '';
  syncControls();
  try {
    await action();
    return true;
  } catch (failure) {
    error.textContent = failure.message;
    return false;
  } finally {
    busy = false;
    status.textContent = '';
    syncControls();
  }
}

async function loadNotes() {
  const connected = await run('notes', 'Leyendo notas…', async () => {
    notes = await request('/api/notes');
    renderNotes();
  });
  byId('reload-notes').hidden = Boolean(connected);
}

upload.addEventListener('submit', async event => {
  event.preventDefault();
  const selected = [...files.files];
  await run('notes', 'Cargando notas…', async () => {
    const errors = [];
    for (const file of selected) {
      try {
        const note = await request('/api/notes?name=' + encodeURIComponent(file.name), {
          method: 'POST',
          headers: { 'Content-Type': 'application/octet-stream' },
          body: file
        });
        notes.push(note);
      } catch (error) {
        errors.push(file.name + ' — ' + error.message);
      }
    }
    files.value = '';
    renderNotes();
    if (errors.length) throw new Error(errors.join('\n'));
  });
  if (notes.length) question.focus();
});

function appendMessage(author, text, sources = []) {
  const message = document.createElement('article');
  const label = document.createElement('strong');
  const content = document.createElement('p');
  message.className = author === 'Tú' ? 'message user' : 'message';
  label.textContent = author;
  content.textContent = text;
  message.append(label, content);
  if (sources.length) {
    const footer = document.createElement('footer');
    footer.textContent = 'Fuentes · ' + sources.join(', ');
    message.append(footer);
  }
  messages.append(message);
  messages.scrollTop = messages.scrollHeight;
}

ask.addEventListener('submit', async event => {
  event.preventDefault();
  const text = question.value.trim();
  if (!text) return;
  await run('chat', 'Buscando en las notas…', async () => {
    const result = await request('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ question: text })
    });
    appendMessage('Tú', text);
    appendMessage('Asistente', result.answer, result.sources);
    question.value = '';
  });
  question.focus();
});

byId('reload-notes').addEventListener('click', loadNotes);
loadNotes();
