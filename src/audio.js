import { freqNote } from './musique.js';

let ctx = null;

export function getCtx() {
  if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

// Son de clairon synthétique : dent de scie filtrée, attaque cuivrée, léger vibrato.
export function jouerNote(freq, dur, quand = 0, vol = 0.22) {
  const c = getCtx();
  const t = c.currentTime + quand;
  const fin = t + dur;

  const osc = c.createOscillator();
  osc.type = 'sawtooth';
  osc.frequency.setValueAtTime(freq * 0.97, t);
  osc.frequency.exponentialRampToValueAtTime(freq, t + 0.045);

  const lfo = c.createOscillator();
  const lfoGain = c.createGain();
  lfo.frequency.value = 5.2;
  lfoGain.gain.setValueAtTime(0, t);
  lfoGain.gain.linearRampToValueAtTime(freq * 0.0035, t + Math.min(0.6, dur));
  lfo.connect(lfoGain).connect(osc.frequency);

  const filtre = c.createBiquadFilter();
  filtre.type = 'lowpass';
  filtre.Q.value = 1.5;
  filtre.frequency.setValueAtTime(freq * 1.5, t);
  filtre.frequency.linearRampToValueAtTime(freq * 6, t + 0.05);
  filtre.frequency.linearRampToValueAtTime(freq * 4, fin);

  const g = c.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(vol, t + 0.03);
  g.gain.setValueAtTime(vol * 0.85, Math.max(t + 0.05, fin - 0.07));
  g.gain.exponentialRampToValueAtTime(0.0001, fin);

  osc.connect(filtre).connect(g).connect(c.destination);
  osc.start(t);
  lfo.start(t);
  osc.stop(fin + 0.05);
  lfo.stop(fin + 0.05);

  return {
    stop() {
      try {
        const now = c.currentTime;
        g.gain.cancelScheduledValues(now);
        g.gain.setValueAtTime(g.gain.value, now);
        g.gain.linearRampToValueAtTime(0.0001, now + 0.03);
        osc.stop(now + 0.05);
        lfo.stop(now + 0.05);
      } catch {
        /* déjà arrêté */
      }
    },
  };
}

export function clic(quand = 0, accent = false) {
  const c = getCtx();
  const t = c.currentTime + quand;
  const osc = c.createOscillator();
  const g = c.createGain();
  osc.type = 'square';
  osc.frequency.value = accent ? 1600 : 1100;
  g.gain.setValueAtTime(0.12, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + 0.04);
  osc.connect(g).connect(c.destination);
  osc.start(t);
  osc.stop(t + 0.05);
  return { stop: () => { try { osc.stop(); } catch { /* */ } } };
}

// Joue une séquence ; renvoie une fonction d'arrêt.
export function jouerSequence(seq, ton, tempo, { onNote, onFin, decompte = false } = {}) {
  getCtx();
  const temps = 60 / tempo;
  let t = 0.12;
  const timers = [];
  const voix = [];

  if (decompte) {
    for (let i = 0; i < 4; i++) {
      voix.push(clic(t, i === 0));
      t += temps;
    }
  }
  seq.forEach((n, i) => {
    const dur = n.b * temps;
    if (n.n !== 'R') voix.push(jouerNote(freqNote(n.n, ton), Math.max(0.08, dur * 0.9), t));
    timers.push(setTimeout(() => onNote?.(i), t * 1000));
    t += dur;
  });
  timers.push(
    setTimeout(() => {
      onNote?.(-1);
      onFin?.();
    }, t * 1000 + 100),
  );

  return () => {
    timers.forEach(clearTimeout);
    voix.forEach((v) => v.stop());
    onNote?.(-1);
  };
}
