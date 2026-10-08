import { parse } from './musique.js';

export const LECONS = [
  {
    id: 'l1',
    titre: 'Le clairon, un instrument naturel',
    duree: '3 min',
    corps: [
      "Le clairon n'a ni pistons ni coulisse : il ne peut produire que les notes de la série harmonique de son tube. On passe d'une note à l'autre uniquement avec les lèvres (tension, ouverture) et la vitesse de l'air.",
      'Les notes utiles sont, de bas en haut : Do grave, Sol, Do médium, Mi, Sol aigu et Do suraigu. Les sonneries n\'utilisent que ces notes-là.',
      "Les sonneries s'écrivent toujours en Do. Sur un clairon en Si♭ (le cas le plus fréquent), un Do écrit sonne en réalité Si♭. Règle la tonalité de ton instrument dans ⚙️ pour que l'accordeur et les sons de référence correspondent.",
    ],
  },
  {
    id: 'l2',
    titre: 'Posture et respiration',
    duree: '5 min',
    corps: [
      "Debout, pieds écartés à la largeur des épaules, genoux souples. Tiens le clairon fermement mais sans crispation, pavillon à l'horizontale ou légèrement vers le bas. Les épaules restent basses et relâchées.",
      "Respire « par le bas » : inspire par les coins de la bouche en sentant le ventre et les côtes s'ouvrir, sans lever les épaules.",
    ],
    etapes: [
      'Inspire sur 4 temps, expire en « ssss » régulier sur 8 temps.',
      'Recommence en allongeant l’expiration : 12 temps, puis 16 temps.',
      "Garde un débit d'air constant du début à la fin : c'est la base d'un son stable.",
    ],
  },
  {
    id: 'l3',
    titre: 'Le buzz : faire vibrer les lèvres',
    duree: '5 min',
    corps: [
      "Le son du clairon vient de la vibration des lèvres, pas de l'instrument. Le « buzz » se travaille d'abord sans clairon.",
    ],
    etapes: [
      'Lèvres jointes comme pour dire « m », coins fermes, souffle : les lèvres doivent vibrer et produire un bourdonnement.',
      "Avec l'embouchure seule : pose-la au centre des lèvres, à peu près moitié lèvre du haut, moitié lèvre du bas, sans appuyer fort.",
      'Fais des « sirènes » : glisse du grave à l’aigu puis redescends, sans couper le son.',
      "2 à 3 minutes par jour suffisent. Arrête dès que les lèvres fatiguent.",
    ],
  },
  {
    id: 'l4',
    titre: 'Ta première note',
    duree: '5 min',
    corps: [
      "Embouchure sur le clairon, respire calmement et lance le son en prononçant « tu », comme si tu crachais un grain de riz. Ne pousse pas : laisse l'air faire le travail.",
      "La note qui sort le plus naturellement est souvent le Sol, parfois le Do médium. Ouvre l'Accordeur 🎙️ pour savoir laquelle tu joues et si elle est juste.",
    ],
    etapes: [
      'Joue la note qui vient, tiens-la 4 temps, respire, recommence 5 fois.',
      "Cherche un son plein et stable : l'aiguille de l'accordeur doit rester près du centre.",
      'Passe ensuite à l’exercice « Sons tenus » dans Pratique.',
    ],
  },
  {
    id: 'l5',
    titre: 'Monter et descendre : les liaisons',
    duree: '5 min',
    corps: [
      "Pour monter : accélère l'air (pense à la voyelle « i » au lieu de « o »), raffermis légèrement les lèvres. N'appuie pas davantage l'embouchure : c'est l'erreur la plus fréquente, elle fatigue et bloque l'aigu.",
      "Pour descendre : relâche, ouvre l'intérieur de la bouche (« o »), garde le même soutien d'air.",
      'Une liaison se joue sans coup de langue : un seul souffle, seules les lèvres changent.',
    ],
    etapes: ['Exercice « Liaison Sol–Do », puis « Liaison Do–Mi–Sol ».', 'Lentement d’abord : la justesse avant la vitesse.'],
  },
  {
    id: 'l6',
    titre: 'Le coup de langue',
    duree: '4 min',
    corps: [
      'Coup de langue simple : « tu » pour une attaque nette, « du » pour une attaque plus douce. La langue libère l’air, elle ne le pousse pas.',
      'Pour les sonneries rapides, on utilise le double coup de langue « tu-ku » (ou « ta-ka ») : « tu » avec la pointe de la langue, « ku » avec l’arrière.',
    ],
    etapes: [
      "Dis « tu-ku-tu-ku » à voix haute, puis seulement en soufflant.",
      'Exercice « Coup de langue répété » à 70 au métronome, puis monte de 5 en 5.',
    ],
  },
  {
    id: 'l7',
    titre: 'Routine et entretien',
    duree: '3 min',
    corps: [
      "15 à 20 minutes par jour valent mieux qu'une heure le dimanche. Repose-toi autant que tu joues : quelques secondes de pause après chaque exercice.",
      "Ordre conseillé : buzz → sons tenus → liaisons → coup de langue → sonneries. Arrête en cas de douleur aux lèvres.",
      "Entretien : vide l'eau après avoir joué, nettoie l'embouchure chaque semaine, rince le clairon à l'eau tiède de temps en temps et sèche-le bien.",
    ],
  },
  {
    id: 'l8',
    titre: 'Sonner en cérémonie',
    duree: '3 min',
    corps: [
      "Échauffe-toi à l'écart avant la cérémonie (buzz et quelques sons tenus à faible volume).",
      "Au signal, porte l'instrument aux lèvres d'un geste net, respire calmement une fois l'embouchure en place, puis lance la sonnerie. Garde un temps de silence avant et après.",
      'Le trac accélère : pense tempo lent et grand souffle. Une sonnerie posée et juste impressionne plus qu’une sonnerie rapide.',
    ],
  },
];

export const EXERCICES = [
  {
    id: 'e-tenus',
    titre: 'Sons tenus',
    niveau: 'Débutant',
    tempo: 60,
    conseil: 'Son stable du début à la fin, respire pendant les silences.',
    seq: parse('G4:4 R:2 G4:4 R:2 C5:4 R:2 C5:4 R:2 G4:4'),
  },
  {
    id: 'e-grave',
    titre: 'Le Do grave',
    niveau: 'Débutant',
    tempo: 60,
    conseil: 'Relâche les lèvres et ouvre la bouche (« o »), sans baisser le soutien.',
    seq: parse('G4:2 C4:2 R:2 G4:2 C4:4 R:2 C5:2 G4:2 C4:4'),
  },
  {
    id: 'e-liaison-1',
    titre: 'Liaison Sol–Do',
    niveau: 'Débutant',
    tempo: 66,
    conseil: 'Sans coup de langue entre les notes : un seul souffle.',
    seq: parse('G4:2 C5:2 G4:2 C5:2 G4:4 R:2 G4:1 C5:1 G4:1 C5:1 G4:4'),
  },
  {
    id: 'e-liaison-2',
    titre: 'Liaison Do–Mi–Sol',
    niveau: 'Intermédiaire',
    tempo: 66,
    conseil: 'Pense « i » en montant, « o » en descendant.',
    seq: parse('C5:2 E5:2 G5:4 R:2 G5:2 E5:2 C5:4 R:2 C5:1 E5:1 G5:1 E5:1 C5:4'),
  },
  {
    id: 'e-echelle',
    titre: 'Échelle des harmoniques',
    niveau: 'Intermédiaire',
    tempo: 72,
    conseil: 'Toutes les notes du clairon, en montant puis en descendant.',
    seq: parse('C4:2 G4:2 C5:2 E5:2 G5:4 R:2 G5:2 E5:2 C5:2 G4:2 C4:4'),
  },
  {
    id: 'e-langue',
    titre: 'Coup de langue répété',
    niveau: 'Intermédiaire',
    tempo: 70,
    conseil: 'Attaques « tu » bien égales ; garde l’air en mouvement entre les notes.',
    seq: parse('C5:0.5 C5:0.5 C5:0.5 C5:0.5 C5:1 C5:1 G4:0.5 G4:0.5 G4:0.5 G4:0.5 G4:1 G4:1 E5:0.5 E5:0.5 E5:0.5 E5:0.5 C5:2'),
  },
  {
    id: 'e-pointes',
    titre: 'Rythmes pointés',
    niveau: 'Intermédiaire',
    tempo: 76,
    conseil: 'Note longue bien tenue, note brève légère et rapprochée de la suivante.',
    seq: parse('G4:0.75 G4:0.25 C5:0.75 C5:0.25 E5:0.75 E5:0.25 G5:2 E5:0.75 E5:0.25 C5:0.75 C5:0.25 G4:0.75 G4:0.25 C5:3'),
  },
  {
    id: 'e-aigu',
    titre: 'Vers le Do suraigu',
    niveau: 'Avancé',
    tempo: 66,
    conseil: 'Air très rapide, pas plus de pression de l’embouchure. Repos après chaque essai.',
    seq: parse('G5:2 C6:2 G5:4 R:4 E5:1 G5:1 C6:2 G5:1 E5:1 C5:4'),
  },
];

export const SONNERIES = [
  {
    id: 's-taps',
    titre: 'Extinction des feux (Taps)',
    niveau: 'Débutant',
    tempo: 52,
    source: 'Sonnerie américaine de 1862, domaine public. Joue-la lentement, avec de grands points d’orgue.',
    seq: parse(
      'G4:0.75 G4:0.25 C5:3 G4:0.75 C5:0.25 E5:3 G4:0.5 C5:0.5 E5:1 G4:0.5 C5:0.5 E5:1 G4:0.5 C5:0.5 E5:2 C5:0.5 E5:0.5 G5:2 E5:0.5 C5:0.5 G4:2 G4:0.75 G4:0.25 C5:4',
    ),
  },
  {
    id: 's-rassemblement',
    titre: "Appel d'étude n°1 — Rassemblement",
    niveau: 'Débutant',
    tempo: 92,
    source: "Composition d'étude originale (registre Sol–Sol aigu).",
    seq: parse('C5:1 C5:0.5 C5:0.5 G4:1 C5:1 E5:1 E5:0.5 E5:0.5 C5:1 E5:1 G5:2 E5:1 C5:1 G4:1 C5:3'),
  },
  {
    id: 's-garde',
    titre: "Appel d'étude n°2 — À la garde",
    niveau: 'Intermédiaire',
    tempo: 100,
    source: "Composition d'étude originale (rythmes pointés, coup de langue).",
    seq: parse(
      'G4:0.75 G4:0.25 C5:1 C5:0.75 C5:0.25 E5:1 E5:0.75 E5:0.25 G5:1 E5:1 C5:1 G4:0.5 G4:0.5 C5:0.5 E5:0.5 G5:2 E5:0.75 C5:0.25 G4:1 C5:3',
    ),
  },
  {
    id: 's-honneurs',
    titre: "Appel d'étude n°3 — Honneurs",
    niveau: 'Avancé',
    tempo: 80,
    source: "Composition d'étude originale (monte jusqu'au Do suraigu).",
    seq: parse('C5:1 E5:1 G5:2 G5:0.5 E5:0.5 C5:1 E5:1 G5:1 C6:2 G5:1 E5:1 C5:1 G4:1 C4:2 G4:1 C5:3'),
  },
];

export const ROUTINE = ['e-tenus', 'e-liaison-1', 'e-langue', 's-taps'];
