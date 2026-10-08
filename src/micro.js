import { useEffect, useState } from 'react';

// Détection de hauteur par autocorrélation (suffisant pour un cuivre, son riche et stable).
export function detecterFrequence(buf, sr) {
  const n = buf.length;
  let rms = 0;
  for (let i = 0; i < n; i++) rms += buf[i] * buf[i];
  rms = Math.sqrt(rms / n);
  if (rms < 0.012) return null;

  const minLag = Math.floor(sr / 1400);
  const maxLag = Math.min(Math.floor(sr / 70), (n >> 1) - 2);
  const c = new Float32Array(maxLag + 2);
  for (let lag = 0; lag <= maxLag + 1; lag++) {
    let s = 0;
    for (let i = 0; i < n - lag; i++) s += buf[i] * buf[i + lag];
    c[lag] = s;
  }

  let d = 1;
  while (d < maxLag && c[d] > c[d + 1]) d++;
  let best = -1;
  let bestV = -Infinity;
  for (let l = Math.max(d, minLag); l <= maxLag; l++) {
    if (c[l] > bestV) {
      bestV = c[l];
      best = l;
    }
  }
  if (best <= 0 || bestV / c[0] < 0.45) return null;

  const x1 = c[best - 1];
  const x2 = c[best];
  const x3 = c[best + 1];
  const a = (x1 + x3 - 2 * x2) / 2;
  const b = (x3 - x1) / 2;
  const decal = a ? -b / (2 * a) : 0;
  return sr / (best + decal);
}

// Hook : écoute le micro tant que `actif` est vrai. lecture = { f } ou null (silence).
export function useMicro(actif) {
  const [lecture, setLecture] = useState(null);
  const [erreur, setErreur] = useState(null);

  useEffect(() => {
    if (!actif) return undefined;
    let stream;
    let raf;
    let ctx;
    let annule = false;
    let dernier = 0;
    setErreur(null);

    (async () => {
      try {
        if (!navigator.mediaDevices?.getUserMedia) throw new Error('micro non pris en charge par ce navigateur');
        stream = await navigator.mediaDevices.getUserMedia({
          audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false },
        });
        if (annule) {
          stream.getTracks().forEach((t) => t.stop());
          return;
        }
        ctx = new (window.AudioContext || window.webkitAudioContext)();
        const an = ctx.createAnalyser();
        an.fftSize = 2048;
        ctx.createMediaStreamSource(stream).connect(an);
        const buf = new Float32Array(an.fftSize);
        const hist = [];

        const boucle = (ts) => {
          raf = requestAnimationFrame(boucle);
          if (ts - dernier < 33) return; // ~30 mesures/s
          dernier = ts;
          an.getFloatTimeDomainData(buf);
          const f = detecterFrequence(buf, ctx.sampleRate);
          if (f) {
            hist.push(f);
            if (hist.length > 5) hist.shift();
            const tri = [...hist].sort((x, y) => x - y);
            setLecture({ f: tri[Math.floor(tri.length / 2)], ts });
          } else {
            hist.length = 0;
            setLecture(null);
          }
        };
        raf = requestAnimationFrame(boucle);
      } catch (e) {
        setErreur(
          e.name === 'NotAllowedError'
            ? "Accès au micro refusé. Autorise le micro pour ce site dans les réglages du navigateur."
            : `Micro indisponible : ${e.message}`,
        );
      }
    })();

    return () => {
      annule = true;
      cancelAnimationFrame(raf);
      stream?.getTracks().forEach((t) => t.stop());
      ctx?.close();
      setLecture(null);
    };
  }, [actif]);

  return { lecture, erreur };
}
