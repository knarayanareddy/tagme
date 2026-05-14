export type CanvasObjectType = 'image' | 'video' | 'text' | 'audio_zone' | 'link';

export interface CanvasObject {
  id: string;
  type: CanvasObjectType;
  worldX: number;
  worldY: number;
  width: number;
  height: number;
  rotation: number;
  src?: string;
  chapter: number;
  zIndex: number;
  hoverFilmstrip?: string[];
  caption?: string;
  year?: number;
  projectName?: string;
  text?: string;
  fontSize?: number;
  color?: string;
}

export interface Chapter {
  id: number;
  title: string;
  subtitle: string;
  worldX: number;
  worldY: number;
  zoom: number;
}

export const WORLD_SIZE = 10000;
export const ORIGIN_X = 5000;
export const ORIGIN_Y = 5000;

export const chapters: Chapter[] = [
  {
    id: 1,
    title: 'Chapter I',
    subtitle: 'Before the Light Changed',
    worldX: 4850,
    worldY: 4700,
    zoom: 0.9,
  },
  {
    id: 2,
    title: 'Chapter II',
    subtitle: 'Places That Remember',
    worldX: 6100,
    worldY: 3900,
    zoom: 0.85,
  },
  {
    id: 3,
    title: 'Chapter III',
    subtitle: 'What the Body Knows',
    worldX: 3700,
    worldY: 6100,
    zoom: 0.85,
  },
  {
    id: 4,
    title: 'Chapter IV',
    subtitle: 'After the Storm',
    worldX: 6700,
    worldY: 6500,
    zoom: 0.8,
  },
];

export const canvasObjects: CanvasObject[] = [

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // CHAPTER 1 — Before the Light Changed  (origin cluster)
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  {
    id: 'img-c1-01',
    type: 'image',
    worldX: 4580,
    worldY: 4380,
    width: 480,
    height: 620,
    rotation: -2.8,
    src: '/images/p1.jpg',
    chapter: 1,
    zIndex: 3,
    hoverFilmstrip: ['/images/p2.jpg', '/images/p6.jpg', '/images/p10.jpg'],
    caption: 'The forest remembers every step taken before yours.',
    projectName: 'Threshold',
    year: 2023,
  },
  {
    id: 'img-c1-02',
    type: 'image',
    worldX: 5080,
    worldY: 4280,
    width: 360,
    height: 480,
    rotation: 3.5,
    src: '/images/p2.jpg',
    chapter: 1,
    zIndex: 4,
    hoverFilmstrip: ['/images/p1.jpg', '/images/p7.jpg'],
    caption: 'Shadow is just light with memory.',
    projectName: 'Chiaroscuro',
    year: 2022,
  },
  {
    id: 'img-c1-03',
    type: 'image',
    worldX: 4180,
    worldY: 4680,
    width: 310,
    height: 400,
    rotation: 5.8,
    src: '/images/p3.jpg',
    chapter: 1,
    zIndex: 2,
    caption: 'Rooms hold the shape of the people who left them.',
    projectName: 'Residue',
    year: 2021,
  },
  {
    id: 'text-c1-01',
    type: 'text',
    worldX: 4760,
    worldY: 5020,
    width: 340,
    height: 100,
    rotation: -1.4,
    chapter: 1,
    zIndex: 5,
    text: '"Some photographs are taken.\nOthers are simply waited for."',
    fontSize: 18,
    color: '#f0ede8',
  },
  {
    id: 'img-c1-04',
    type: 'image',
    worldX: 5320,
    worldY: 4680,
    width: 260,
    height: 340,
    rotation: -4.2,
    src: '/images/p10.jpg',
    chapter: 1,
    zIndex: 3,
    caption: 'Every line on the face is a sentence completed.',
    projectName: 'Chronicle',
    year: 2022,
  },

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // CHAPTER 2 — Places That Remember
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  {
    id: 'img-c2-01',
    type: 'image',
    worldX: 5900,
    worldY: 3620,
    width: 540,
    height: 380,
    rotation: -1.6,
    src: '/images/p5.jpg',
    chapter: 2,
    zIndex: 3,
    hoverFilmstrip: ['/images/p8.jpg', '/images/p9.jpg'],
    caption: 'The sea does not negotiate.',
    projectName: 'Pelagic',
    year: 2023,
  },
  {
    id: 'img-c2-02',
    type: 'image',
    worldX: 6380,
    worldY: 3440,
    width: 380,
    height: 510,
    rotation: 4.1,
    src: '/images/p8.jpg',
    chapter: 2,
    zIndex: 4,
    caption: 'Every departure is also an arrival.',
    projectName: 'Transit',
    year: 2022,
  },
  {
    id: 'text-c2-01',
    type: 'text',
    worldX: 6120,
    worldY: 4080,
    width: 300,
    height: 90,
    rotation: 2.3,
    chapter: 2,
    zIndex: 5,
    text: '"Geography is just time\nmade visible."',
    fontSize: 17,
    color: '#c8927a',
  },
  {
    id: 'img-c2-03',
    type: 'image',
    worldX: 5660,
    worldY: 3840,
    width: 270,
    height: 360,
    rotation: -3.9,
    src: '/images/p9.jpg',
    chapter: 2,
    zIndex: 2,
    caption: 'Paths that ask you to be lost.',
    projectName: 'Wayward',
    year: 2021,
  },
  {
    id: 'img-c2-04',
    type: 'image',
    worldX: 6600,
    worldY: 3780,
    width: 300,
    height: 220,
    rotation: -6.2,
    src: '/images/p3.jpg',
    chapter: 2,
    zIndex: 3,
    caption: 'What the walls heard and kept.',
    projectName: 'Acoustic Memory',
    year: 2020,
  },

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // CHAPTER 3 — What the Body Knows
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  {
    id: 'img-c3-01',
    type: 'image',
    worldX: 3380,
    worldY: 5920,
    width: 460,
    height: 600,
    rotation: 2.6,
    src: '/images/p4.jpg',
    chapter: 3,
    zIndex: 3,
    hoverFilmstrip: ['/images/p10.jpg', '/images/p1.jpg'],
    caption: 'The reach is more honest than the grasp.',
    projectName: 'Gesture',
    year: 2023,
  },
  {
    id: 'img-c3-02',
    type: 'image',
    worldX: 3880,
    worldY: 6320,
    width: 360,
    height: 470,
    rotation: -4.3,
    src: '/images/p6.jpg',
    chapter: 3,
    zIndex: 4,
    caption: 'Light from behind makes silhouettes of saints.',
    projectName: 'Aureole',
    year: 2022,
  },
  {
    id: 'text-c3-01',
    type: 'text',
    worldX: 3480,
    worldY: 6520,
    width: 320,
    height: 110,
    rotation: -1.7,
    chapter: 3,
    zIndex: 5,
    text: '"The body is an archive\nno one teaches you to read."',
    fontSize: 18,
    color: '#f0ede8',
  },
  {
    id: 'img-c3-03',
    type: 'image',
    worldX: 3020,
    worldY: 6180,
    width: 280,
    height: 360,
    rotation: 6.4,
    src: '/images/p7.jpg',
    chapter: 3,
    zIndex: 2,
    caption: 'Clarity comes only after the dissolution.',
    projectName: 'Aftermath',
    year: 2021,
  },

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // CHAPTER 4 — After the Storm
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  {
    id: 'img-c4-01',
    type: 'image',
    worldX: 6480,
    worldY: 6320,
    width: 520,
    height: 360,
    rotation: -2.4,
    src: '/images/p7.jpg',
    chapter: 4,
    zIndex: 3,
    hoverFilmstrip: ['/images/p5.jpg', '/images/p3.jpg'],
    caption: 'Clarity comes only after the dissolution.',
    projectName: 'Aftermath',
    year: 2023,
  },
  {
    id: 'text-c4-01',
    type: 'text',
    worldX: 6860,
    worldY: 6720,
    width: 360,
    height: 130,
    rotation: 1.9,
    chapter: 4,
    zIndex: 5,
    text: '"What survives the flood\nis not what we packed\nbut what we forgot to."',
    fontSize: 16,
    color: '#f0ede8',
  },
  {
    id: 'img-c4-02',
    type: 'image',
    worldX: 7080,
    worldY: 6240,
    width: 320,
    height: 430,
    rotation: 3.7,
    src: '/images/p9.jpg',
    chapter: 4,
    zIndex: 2,
    caption: 'The path through is always darker than the path around.',
    projectName: 'Passage',
    year: 2022,
  },
  {
    id: 'img-c4-03',
    type: 'image',
    worldX: 6280,
    worldY: 6760,
    width: 280,
    height: 360,
    rotation: -5.8,
    src: '/images/p2.jpg',
    chapter: 4,
    zIndex: 3,
    caption: 'Faces we return to in the dark.',
    projectName: 'Night Study',
    year: 2021,
  },

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // SCATTERED — ambient drifters between chapters
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  {
    id: 'img-drift-01',
    type: 'image',
    worldX: 5480,
    worldY: 5520,
    width: 290,
    height: 380,
    rotation: -5.3,
    src: '/images/p2.jpg',
    chapter: 1,
    zIndex: 2,
    caption: 'Self-portrait, twice removed.',
    projectName: 'Mirror Studies',
    year: 2020,
  },
  {
    id: 'img-drift-02',
    type: 'image',
    worldX: 4280,
    worldY: 5360,
    width: 350,
    height: 250,
    rotation: 2.8,
    src: '/images/p5.jpg',
    chapter: 2,
    zIndex: 2,
    caption: 'Horizon as punctuation mark.',
    projectName: 'Flat Line',
    year: 2020,
  },
  {
    id: 'img-drift-03',
    type: 'image',
    worldX: 5600,
    worldY: 4980,
    width: 240,
    height: 300,
    rotation: -1.8,
    src: '/images/p4.jpg',
    chapter: 3,
    zIndex: 2,
    caption: 'Between gestures, silence.',
    projectName: 'Interim',
    year: 2019,
  },
  {
    id: 'text-drift-01',
    type: 'text',
    worldX: 5150,
    worldY: 5320,
    width: 220,
    height: 70,
    rotation: -0.8,
    chapter: 1,
    zIndex: 4,
    text: 'scroll · drag · zoom · wander',
    fontSize: 11,
    color: 'rgba(240,237,232,0.22)',
  },
  {
    id: 'text-drift-02',
    type: 'text',
    worldX: 5840,
    worldY: 5080,
    width: 240,
    height: 60,
    rotation: -2.5,
    chapter: 4,
    zIndex: 3,
    text: 'press G for story mode\npress T for time drift',
    fontSize: 10,
    color: 'rgba(200,146,122,0.3)',
  },
  {
    id: 'img-drift-04',
    type: 'image',
    worldX: 4680,
    worldY: 5680,
    width: 200,
    height: 260,
    rotation: 7.1,
    src: '/images/p8.jpg',
    chapter: 2,
    zIndex: 2,
    caption: 'Waiting platforms. Unnamed cities.',
    projectName: 'Between Here',
    year: 2019,
  },
];
