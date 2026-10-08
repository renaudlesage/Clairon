import { useEffect, useState } from 'react';

export function lire(cle, defaut) {
  try {
    const v = localStorage.getItem(cle);
    return v ? JSON.parse(v) : defaut;
  } catch {
    return defaut;
  }
}

export function usePersistant(cle, defaut) {
  const [val, setVal] = useState(() => lire(cle, defaut));
  useEffect(() => {
    try {
      localStorage.setItem(cle, JSON.stringify(val));
    } catch {
      /* stockage indisponible : on continue en mémoire */
    }
  }, [cle, val]);
  return [val, setVal];
}

export const aujourdhui = () => new Date().toISOString().slice(0, 10);

export function serie(jours) {
  const set = new Set(jours);
  let n = 0;
  const d = new Date();
  if (!set.has(d.toISOString().slice(0, 10))) d.setDate(d.getDate() - 1);
  while (set.has(d.toISOString().slice(0, 10))) {
    n++;
    d.setDate(d.getDate() - 1);
  }
  return n;
}
