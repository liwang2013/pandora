const worlds = [
  { id: 'claude-opus-5.6', name: 'Claude Opus 5.6', cover: 'dusk' },
  { id: 'claude-sonnet-5.6', name: 'Claude Sonnet 5.6', cover: 'night' },
  { id: 'gemini-4-neon', name: 'Gemini 4 Neon', cover: 'night' },
  { id: 'gemini-helium', name: 'Gemini Helium', cover: 'dusk' },
  { id: 'gpt-6.2-sol', name: 'GPT-6.2 Sol', cover: 'dusk' },
  { id: 'gpt-6.3-astra', name: 'GPT-6.3 Astra', cover: 'dusk' },
  { id: 'grok-bot', name: 'Grok Bot', cover: 'night' },
  { id: 'muse-spark-1.3', name: 'Muse Spark 1.3', cover: 'day' }
];

function screenshot(world, phase) {
  return `assets/screenshots/${world.id}/${phase}.webp`;
}

const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const scenery = document.querySelector('.scenery');
const featured = document.querySelector('#featured');
const autoplay = document.querySelector('#autoplay');
const slides = document.querySelector('#slides');
let active = 0;
let playing = !reducedMotion.matches;
let timer;
let slideRequest = 0;

function scheduleSlide() {
  clearTimeout(timer);
  if (playing && !document.hidden && !document.querySelector('dialog[open]')) {
    timer = setTimeout(() => showSlide(active + 1), 12000);
  }
}

function setPlaying(enabled) {
  playing = enabled;
  autoplay.setAttribute('aria-label', enabled ? 'Pause slideshow' : 'Play slideshow');
  autoplay.querySelector('use').setAttribute('href', enabled ? '#pause' : '#play');
  scheduleSlide();
}

async function showSlide(index) {
  const request = ++slideRequest;
  active = (index + worlds.length) % worlds.length;
  const world = worlds[active];
  const next = scenery.querySelector('img:not(.current)');
  next.src = screenshot(world, world.cover);
  try {
    await next.decode();
  } catch {
    if (request === slideRequest) scheduleSlide();
    return;
  }
  if (request !== slideRequest) return;
  scenery.querySelector('.current').classList.remove('current');
  next.classList.add('current');
  featured.href = world.id + '.html';
  featured.querySelector('strong').textContent = world.name;
  slides.querySelector('[aria-current]').removeAttribute('aria-current');
  slides.children[active].setAttribute('aria-current', 'true');
  scheduleSlide();
}

worlds.forEach((world, index) => {
  const button = document.createElement('button');
  button.setAttribute('aria-label', 'Show ' + world.name);
  if (index === 0) button.setAttribute('aria-current', 'true');
  button.onclick = () => showSlide(index);
  slides.append(button);
});
document.querySelector('#previous').onclick = () => showSlide(active - 1);
document.querySelector('#forward').onclick = () => showSlide(active + 1);
autoplay.onclick = () => setPlaying(!playing);
document.addEventListener('visibilitychange', scheduleSlide);
reducedMotion.onchange = () => setPlaying(!reducedMotion.matches);
setPlaying(playing);

const spores = document.querySelector('.spores');
document.querySelector('.hero').onpointermove = event => {
  if (reducedMotion.matches || event.pointerType !== 'mouse') return;
  spores.style.setProperty('--x', event.pageX + 'px');
  spores.style.setProperty('--y', event.pageY + 'px');
};
for (let i = 0; i < 48; i++) {
  const dot = document.createElement('i');
  dot.style.left = Math.random() * 100 + '%';
  dot.style.top = Math.random() * 100 + '%';
  dot.style.width = dot.style.height = 1 + Math.random() * 2 + 'px';
  dot.style.animationDelay = -Math.random() * 18 + 's';
  spores.append(dot);
}

const interfaceDialog = document.querySelector('#interface');
const template = document.querySelector('#world');
const promptTile = document.querySelector('.prompt-tile');
const cards = worlds.map(world => {
  const card = template.content.firstElementChild.cloneNode(true);
  const explore = card.querySelector('.explore');
  explore.href = world.id + '.html';
  explore.querySelector('h3').textContent = world.name;
  const source = card.querySelector('.source');
  source.href = explore.href;
  source.title = 'Download ' + world.name + ' HTML';
  source.setAttribute('aria-label', source.title);
  const preview = card.querySelector('.interface');
  preview.setAttribute('aria-label', 'View ' + world.name + ' interface');
  preview.onclick = () => {
    interfaceDialog.querySelector('h3').textContent = world.name;
    const image = interfaceDialog.querySelector('img');
    image.alt = world.name + ' with its world editor open';
    image.src = screenshot(world, 'interface');
    interfaceDialog.showModal();
    scheduleSlide();
  };
  promptTile.before(card);
  return card;
});

const phases = document.querySelectorAll('[data-phase]');
function setPhase(phase) {
  phases.forEach(button => button.setAttribute('aria-pressed', button.dataset.phase === phase));
  cards.forEach((card, index) => {
    const image = card.querySelector('img');
    image.src = screenshot(worlds[index], phase);
    image.alt = worlds[index].name + ' valley at ' + phase;
  });
}
phases.forEach(button => button.onclick = () => setPhase(button.dataset.phase));
setPhase('night');

const promptDialog = document.querySelector('#prompt');
const promptText = promptDialog.querySelector('pre');
const copy = document.querySelector('#copy-prompt');
const copyLabel = copy.querySelector('span');
async function openPrompt() {
  promptDialog.showModal();
  scheduleSlide();
  copyLabel.textContent = 'Copy prompt';
  promptText.scrollTop = 0;
  if (!copy.disabled && promptText.textContent) return;
  copy.disabled = true;
  promptText.textContent = 'Loading…';
  try {
    const response = await fetch('prompt.md');
    if (!response.ok) throw Error(response.status);
    promptText.textContent = await response.text();
    copy.disabled = false;
  } catch {
    promptText.textContent = 'Could not load the prompt. Use “Open Markdown” to read it directly.';
  }
}
document.querySelectorAll('[data-prompt]').forEach(button => button.onclick = openPrompt);
copy.onclick = async () => {
  try {
    await navigator.clipboard.writeText(promptText.textContent);
    copyLabel.textContent = 'Copied!';
  } catch {
    const selection = window.getSelection();
    selection.selectAllChildren(promptText);
    copyLabel.textContent = 'Text selected';
  }
};

document.querySelectorAll('dialog').forEach(dialog => {
  dialog.querySelector('.dismiss').onclick = () => dialog.close();
  dialog.onclick = event => {
    if (event.target === dialog) dialog.close();
  };
  dialog.onclose = scheduleSlide;
});
