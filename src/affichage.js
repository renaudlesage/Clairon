// Affichage : Auto (suit l'appareil), Clair ou Sombre, comme dans les autres applis.
// data-theme="clair" | "sombre" sur <html> ; absent = Auto. Choix propre à l'appareil ; sombre si l'appareil n'indique rien.
const CLE = 'clairon.affichage'

export const SUIVANT = { auto: 'clair', clair: 'sombre', sombre: 'auto' }
export const LIBELLE = { auto: 'Auto', clair: 'Clair', sombre: 'Sombre' }

export function lireAffichage() {
  try {
    const t = localStorage.getItem(CLE)
    return t === 'clair' || t === 'sombre' ? t : 'auto'
  } catch {
    return 'auto'
  }
}

export function appliquerAffichage(choix) {
  const html = document.documentElement
  if (choix === 'auto') delete html.dataset.theme
  else html.dataset.theme = choix
  try {
    if (choix === 'auto') localStorage.removeItem(CLE)
    else localStorage.setItem(CLE, choix)
  } catch {
    // Stockage indisponible : le choix vaut pour la session.
  }
}
