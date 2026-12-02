// Last Letter Reactor: DOM wiring, the countdown, and the three screens.
// The rules live in reactor.js; the dictionary lives in words.js; this file
// only shows them. ?shot=start|play|end (with &seed=N) stages a fixed,
// deterministic scene for screenshots and sets window.__shotReady.
import { STARTERS } from './words.js';
import { createReactor, playWord, breakCombo, requiredLetter, isEcho, ECHO_BONUS_SECONDS } from './reactor.js';

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
const seedParam = Number.parseInt(params.get('seed') ?? '', 10);
const seed = Number.isInteger(seedParam) ? seedParam : 1;

/** Tiny deterministic picker so a seed always stages the same round. */
function pickStarter(s) {
  return STARTERS[Math.abs(s) % STARTERS.length];
}

const els = {};
for (const id of ['screenStart','screenPlay','screenEnd','score','chainLen','combo','perWord','timerBar','currentWord','needLine','wordInput','feedback','chain','chainEnd','endScore','endDetail','status']) {
  els[id] = document.getElementById(id);
}

let state = null;
let timeLeft = 0;
let timerId = null;
let echoFlags = [];

function showScreen(name) {
  for (const key of ['screenStart','screenPlay','screenEnd']) els[key].classList.toggle('on', key === name);
}

function chainTiles(target, chain, pointsLog) {
  target.innerHTML = '';
  chain.forEach((word, i) => {
    const tile = document.createElement('div');
    tile.className = 'tile' + (isEcho(word) && i > 0 ? ' echoTile' : '');
    const head = word.slice(0, -1).toUpperCase();
    const tail = word[word.length - 1].toUpperCase();
    tile.innerHTML = '';
    const span = document.createElement('span');
    span.textContent = (i === 0 ? '' : '→ ') + head;
    const link = document.createElement('span');
    link.className = 'link';
    link.textContent = tail;
    tile.append(span, link);
    if (pointsLog && pointsLog[i]) {
      const small = document.createElement('small');
      small.textContent = pointsLog[i];
      tile.append(small);
    }
    target.append(tile);
  });
}

let pointsLog = [];
function render(feedbackText, feedbackClass) {
  const current = state.chain[state.chain.length - 1];
  els.score.textContent = String(state.score);
  els.chainLen.textContent = String(state.chain.length);
  els.combo.textContent = 'x' + (1 + Math.floor(state.combo / 4));
  els.perWord.textContent = state.secondsPerWord.toFixed(1) + 's';
  els.currentWord.innerHTML = '';
  const a = document.createElement('span');
  a.textContent = current.slice(0, -1).toUpperCase();
  const b = document.createElement('span');
  b.className = 'last';
  b.textContent = current[current.length - 1].toUpperCase();
  els.currentWord.append(a, b);
  els.needLine.innerHTML = '';
  const n1 = document.createTextNode('Your next word must start with ');
  const n2 = document.createElement('b');
  n2.textContent = requiredLetter(state).toUpperCase();
  els.needLine.append(n1, n2);
  chainTiles(els.chain, state.chain, pointsLog);
  if (feedbackText !== undefined) {
    els.feedback.textContent = feedbackText;
    els.feedback.className = feedbackClass || '';
  }
  els.status.textContent = feedbackText || '';
}

function stopTimer() {
  if (timerId !== null) { clearInterval(timerId); timerId = null; }
}

function startTimer() {
  stopTimer();
  timeLeft = state.secondsPerWord;
  els.timerBar.style.width = '100%';
  timerId = setInterval(() => {
    timeLeft -= 0.1;
    const fraction = Math.max(0, timeLeft / state.secondsPerWord);
    els.timerBar.style.width = fraction * 100 + '%';
    // The bar turns alarm-red in the last third, so the meltdown reads at a glance.
    els.timerBar.style.background = fraction < 0.34 ? '#ff5147' : 'linear-gradient(90deg, #ff7847, #ffb340)';
    if (timeLeft <= 0) endRound();
  }, 100);
}

function endRound() {
  stopTimer();
  state.over = true;
  els.endScore.textContent = `FINAL SCORE ${state.score} — chain of ${state.chain.length} words`;
  els.endDetail.textContent = `Best combo streak: ${state.bestCombo} words in a row. The Reactor reached ${state.secondsPerWord.toFixed(1)} seconds per word before shutdown.`;
  chainTiles(els.chainEnd, state.chain, pointsLog);
  showScreen('screenEnd');
}

function submitWord() {
  const verdict = playWord(state, els.wordInput.value);
  if (verdict.ok) {
    pointsLog.push('+' + verdict.points + (verdict.echo ? ' ECHO x2' : ''));
    render(verdict.reason, verdict.echo ? 'echo' : 'good');
    els.wordInput.value = '';
    startTimer();
    if (verdict.echo) timeLeft = Math.min(state.secondsPerWord, timeLeft + ECHO_BONUS_SECONDS);
  } else {
    breakCombo(state);
    render(verdict.reason, 'bad');
  }
  els.wordInput.focus();
}

function startRound(starter) {
  state = createReactor(starter);
  pointsLog = ['starter'];
  echoFlags = [];
  showScreen('screenPlay');
  render(`The Reactor opens with ${starter.toUpperCase()}. Chain from its last letter!`, 'good');
  els.wordInput.value = '';
  startTimer();
  els.wordInput.focus();
}

/** Deterministic scenes for screenshots: start = how-to, play/end = a scripted chain played by the real rules. */
function stageShot(name) {
  if (name === 'play' || name === 'end') {
    state = createReactor('planet');
    pointsLog = ['starter'];
    for (const w of ['tiger', 'river', 'rainbow', 'water', 'rocket']) {
      const v = playWord(state, w);
      if (v.ok) pointsLog.push('+' + v.points + (v.echo ? ' ECHO x2' : ''));
    }
    showScreen('screenPlay');
    render('ROCKET accepted! +28 points (combo x2). RIVER was an ECHO — double points. Keep the chain alive!', 'good');
    els.wordInput.value = 'tornado';
    els.timerBar.style.width = '62%';
    if (name === 'end') {
      endRound();
    }
  } else {
    showScreen('screenStart');
  }
  requestAnimationFrame(() => requestAnimationFrame(() => { window.__shotReady = true; }));
}

document.getElementById('startBtn').addEventListener('click', () => startRound(pickStarter(seed + Date.now() % STARTERS.length)));
document.getElementById('againBtn').addEventListener('click', () => startRound(pickStarter(Date.now() % STARTERS.length)));
document.getElementById('playBtn').addEventListener('click', submitWord);
els.wordInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') submitWord(); });
document.addEventListener('keydown', (e) => {
  if ((e.key === 'r' || e.key === 'R') && state && state.over) startRound(pickStarter(Date.now() % STARTERS.length));
});

if (shot) stageShot(shot);
