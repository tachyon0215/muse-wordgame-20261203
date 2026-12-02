// Last Letter Reactor: the pure rules of the game, with no DOM in sight.
// The twist: every word you play must START with the LAST letter of the
// word before it. Each word you play heats the Reactor, so your time per
// word shrinks. A word that ENDS with the letter it STARTED with is an
// ECHO: double points and a sip of extra time.
import { WORD_SET } from './words.js';

/** Seconds for the very first word; each played word melts this down. */
export const START_SECONDS_PER_WORD = 12;
/** The meltdown floor: the timer never gives less than this per word. */
export const MIN_SECONDS_PER_WORD = 4;
/** How much faster the Reactor gets after each accepted word. */
export const MELTDOWN_STEP = 0.6;
/** Extra seconds an ECHO word buys back. */
export const ECHO_BONUS_SECONDS = 2;
/** Letter values for scoring: rare letters are worth more. */
const LETTER_POINTS = {
  a:1,b:3,c:3,d:2,e:1,f:4,g:2,h:4,i:1,j:8,k:5,l:1,m:3,
  n:1,o:1,p:3,q:10,r:1,s:1,t:1,u:1,v:4,w:4,x:8,y:4,z:10,
};

/** Create a fresh reactor state around a starter word. */
export function createReactor(starterWord) {
  return {
    chain: [starterWord],
    used: new Set([starterWord]),
    score: 0,
    combo: 0,
    bestCombo: 0,
    secondsPerWord: START_SECONDS_PER_WORD,
    over: false,
    lastEvent: 'start',
  };
}

/** The letter the next word must start with. */
export function requiredLetter(state) {
  const last = state.chain[state.chain.length - 1];
  return last[last.length - 1];
}

/** Points a word is worth before combo/echo multipliers. */
export function wordPoints(word) {
  let points = 0;
  for (const ch of word) points += LETTER_POINTS[ch] ?? 1;
  return points + Math.max(0, word.length - 4);
}

/** True when a word starts and ends with the same letter (an ECHO). */
export function isEcho(word) {
  return word.length > 1 && word[0] === word[word.length - 1];
}

/**
 * Try to play `rawWord` on the reactor. Returns a verdict object the UI
 * renders verbatim, so every rejection tells the player exactly why:
 * { ok, reason, points, echo }.
 */
export function playWord(state, rawWord) {
  const word = String(rawWord || '').trim().toLowerCase();
  if (state.over) return { ok: false, reason: 'The Reactor has shut down. Start a new round!' };
  if (word.length < 3) return { ok: false, reason: `"${word || '…'}" is too short — words need at least 3 letters.` };
  if (!/^[a-z]+$/.test(word)) return { ok: false, reason: 'Letters only, please — a–z, no spaces or symbols.' };
  const need = requiredLetter(state);
  if (word[0] !== need) {
    return { ok: false, reason: `Must start with "${need.toUpperCase()}" — the last letter of ${state.chain[state.chain.length - 1].toUpperCase()}.` };
  }
  if (state.used.has(word)) return { ok: false, reason: `"${word.toUpperCase()}" is already in your chain — no repeats in the Reactor.` };
  if (!WORD_SET.has(word)) return { ok: false, reason: `"${word.toUpperCase()}" is not in the Reactor's dictionary. Try another ${need.toUpperCase()} word.` };

  const echo = isEcho(word);
  state.combo += 1;
  state.bestCombo = Math.max(state.bestCombo, state.combo);
  const multiplier = 1 + Math.floor(state.combo / 4);
  const points = wordPoints(word) * multiplier * (echo ? 2 : 1);
  state.score += points;
  state.chain.push(word);
  state.used.add(word);
  state.secondsPerWord = Math.max(MIN_SECONDS_PER_WORD, state.secondsPerWord - MELTDOWN_STEP);
  state.lastEvent = echo ? 'echo' : 'play';
  return { ok: true, reason: echo ? `ECHO! ${word.toUpperCase()} starts and ends with ${word[0].toUpperCase()} — double points, +${ECHO_BONUS_SECONDS}s!` : `${word.toUpperCase()} accepted! +${points} points.`, points, echo };
}

/** A rejected word breaks the combo (but never the chain). */
export function breakCombo(state) {
  state.combo = 0;
}
