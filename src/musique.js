// Notes jouables sur un clairon (instrument naturel) — notation ÉCRITE (en Do).
// harm = rang dans la série harmonique du tube ; pas = position sur la portée (0 = Mi, 1re ligne).
export const NOTES = {
  C4: { nom: 'Do grave', court: 'Do', harm: 2, pas: -2 },
  G4: { nom: 'Sol', court: 'Sol', harm: 3, pas: 2 },
  C5: { nom: 'Do médium', court: 'Do', harm: 4, pas: 5 },
  E5: { nom: 'Mi', court: 'Mi', harm: 5, pas: 7 },
  G5: { nom: 'Sol aigu', court: 'Sol', harm: 6, pas: 9 },
  C6: { nom: 'Do suraigu', court: 'Do', harm: 8, pas: 12 },
};

export const ORDRE = ['C4', 'G4', 'C5', 'E5', 'G5', 'C6'];

// Fréquence fondamentale (pédale) du tube selon la tonalité de l'instrument.
export const TONALITES = {
  sib: { label: 'Si♭ (le plus courant)', fond: 116.54 },
  do: { label: 'Do', fond: 130.81 },
  mib: { label: 'Mi♭', fond: 155.56 },
};

export const freqNote = (id, ton) => NOTES[id].harm * TONALITES[ton].fond;

const NOMS = ['Do', 'Do♯', 'Ré', 'Mi♭', 'Mi', 'Fa', 'Fa♯', 'Sol', 'La♭', 'La', 'Si♭', 'Si'];

// Nom de la hauteur réelle (convention française : Do3 = do central).
export function nomReel(f) {
  const m = Math.round(69 + 12 * Math.log2(f / 440));
  return NOMS[((m % 12) + 12) % 12] + (Math.floor(m / 12) - 2);
}

// Associe une fréquence mesurée à la note de clairon la plus proche.
export function identifier(f, ton) {
  const fond = TONALITES[ton].fond;
  let best = null;
  for (const id of ORDRE) {
    const cents = 1200 * Math.log2(f / (NOTES[id].harm * fond));
    if (!best || Math.abs(cents) < Math.abs(best.cents)) best = { id, cents };
  }
  if (Math.abs(best.cents) > 300) return { id: null, cents: best.cents };
  return best;
}

// Notation compacte : "G4:0.75 G4:0.25 C5:3 R:2" (durées en temps, noire = 1).
export function parse(txt) {
  return txt
    .trim()
    .split(/\s+/)
    .map((tok) => {
      const [n, b] = tok.split(':');
      return { n, b: Number(b) };
    });
}

export const dureeTotale = (seq) => seq.reduce((s, x) => s + x.b, 0);
