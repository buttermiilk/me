export type DesignMedia = {
  type: 'image' | 'video';
  src: string;
  alt: string;
  label: string;
  shape?: 'square';
  poster?: string;
};

export type DesignRow = {
  layout: 'equal' | 'wide-square' | 'full';
  media: DesignMedia[];
};

export type DesignProject = {
  title: string;
  category: string;
  description: string;
  accent: 'red' | 'green' | 'aqua' | 'blue';
  rows: DesignRow[];
};

export type ArchiveWork = {
  title: string;
  category: string;
  src: string;
  alt: string;
  layout: 'wide' | 'square' | 'portrait' | 'full';
  fit?: 'cover' | 'contain';
  pixelated?: boolean;
};

export type ArchiveRow = {
  layout: 'triptych' | 'wide-square' | 'full';
  works: ArchiveWork[];
};

export const designProjects: DesignProject[] = [
  {
    title: 'Ignis de Ruina',
    category: 'SEATC 2 / Finals NM1',
    description: 'Hazel did the initial character artwork, so naturally I focused around a red-lit 3D environment. Turned out to be, unironically, one of my best work.',
    accent: 'red',
    rows: [
      { layout: 'equal', media: [
        { type: 'image', src: '/graphics/designs/ignis-cover.webp', alt: 'Ignis de Ruina artwork with a red-haired character surrounded by fire', label: 'final / 16:9' },
        { type: 'video', src: '/graphics/designs/ignis-scene.mp4', poster: '/graphics/designs/ignis-cover.webp', alt: 'Animated red 3D scene made for Ignis de Ruina', label: 'scene motion' },
      ] },
      { layout: 'full', media: [{ type: 'image', src: '/graphics/designs/ignis-title-board.webp', alt: 'Presentation board showing the Ignis de Ruina title design', label: 'title system' }] },
      { layout: 'full', media: [{ type: 'image', src: '/graphics/designs/ignis-vfx-board.webp', alt: 'Presentation board showing the environment and visual effects for Ignis de Ruina', label: 'environment / VFX' }] },
    ],
  },
  {
    title: 'False/Deity',
    category: 'SEATC 2 / RO16 HR1',
    description: 'The song didn\'t vibe with this background, because this was made before the song was finalized. Still turned out to be my best work, despite the theme being quite off.',
    accent: 'green',
    rows: [
      { layout: 'equal', media: [
        { type: 'image', src: '/graphics/designs/false-deity-cover.webp', alt: 'Green abstract False Deity final artwork', label: 'final frame' },
        { type: 'image', src: '/graphics/designs/false-deity-object.webp', alt: 'Purple crystalline object held above a hand', label: 'object study' },
      ] },
      { layout: 'equal', media: [
        { type: 'video', src: '/graphics/designs/false-deity-loop.mp4', poster: '/graphics/designs/false-deity-cover.webp', alt: 'Looping animated scene for False Deity', label: 'final loop' },
        { type: 'image', src: '/graphics/designs/false-deity-initial.webp', alt: 'Early pink and purple layout exploration for False Deity', label: 'early direction' },
      ] },
      { layout: 'full', media: [{ type: 'image', src: '/graphics/designs/false-deity-board.webp', alt: 'Presentation board showing the False Deity final composition and crops', label: 'presentation board' }] },
    ],
  },
  {
    title: 'Hikari',
    category: 'Vietnam osu!taiko Tournament 5 / Grand Finals TB',
    description: 'It fits the song\'s vibe in my opinion, although it is very simple. I focused on a soothing color palette but still kept the myth.',
    accent: 'aqua',
    rows: [
      { layout: 'wide-square', media: [
        { type: 'image', src: '/graphics/designs/hikari-cover.webp', alt: 'Hikari tournament banner with a luminous lotus in a starfield', label: 'custom banner' },
        { type: 'image', src: '/graphics/designs/hikari-jacket.webp', alt: 'Square Hikari jacket artwork', label: 'jacket', shape: 'square' },
      ] },
      { layout: 'full', media: [{ type: 'video', src: '/graphics/designs/hikari-loop.mp4', poster: '/graphics/designs/hikari-cover.webp', alt: 'Looping lotus animation for Hikari', label: 'lotus loop' }] },
    ],
  },
  {
    title: 'Idealess Ideology',
    category: 'Vietnam osu!taiko Tournament 6 / Finals TB',
    description: 'Cold blue abstract forms explored through object renders and type distortion. This one in particular took very long to finalize, part because the object was quite hard to make.',
    accent: 'blue',
    rows: [
      { layout: 'wide-square', media: [
        { type: 'image', src: '/graphics/designs/idealess-cover.webp', alt: 'Blue Idealess Ideology title artwork', label: 'final frame' },
        { type: 'image', src: '/graphics/designs/idealess-jacket.webp', alt: 'Square Idealess Ideology jacket', label: 'jacket', shape: 'square' },
      ] },
      { layout: 'equal', media: [
        { type: 'image', src: '/graphics/designs/idealess-initial.webp', alt: 'Early dark abstract form for Idealess Ideology', label: 'initial form' },
        { type: 'image', src: '/graphics/designs/idealess-object.webp', alt: 'Refined blue abstract object for Idealess Ideology', label: 'object study' },
      ] },
      { layout: 'full', media: [{ type: 'image', src: '/graphics/designs/idealess-board.webp', alt: 'Presentation board for Idealess Ideology', label: 'presentation board' }] },
    ],
  },
];

export const archiveRows: ArchiveRow[] = [
  { layout: 'triptych', works: [
    { title: 'Metalheart Experiment 1', category: '3D experiment', src: '/graphics/designs/metalheart-tall.webp', alt: 'Tall blue metallic abstract form', layout: 'portrait', fit: 'contain' },
    { title: 'Metalheart, first lesson', category: '3D experiment', src: '/graphics/designs/metalheart-preproc.webp', alt: 'Blue metallic abstract object before post processing', layout: 'square' },
    { title: 'Metalheart, second lesson', category: '3D experiment', src: '/graphics/designs/metalheart-postproc.webp', alt: 'Red metallic abstract object after post processing', layout: 'square' },
  ] },
  { layout: 'wide-square', works: [
    { title: 'Abstract shapes', category: 'layout study', src: '/graphics/designs/abstract-shapes.webp', alt: 'Black and white geometric layout study', layout: 'wide', fit: 'contain' },
    { title: 'Pixel character', category: 'pixel art experiment; I drew it!', src: '/graphics/designs/pixel-character.webp', alt: 'Pink-haired pixel art character', layout: 'square', fit: 'contain', pixelated: true },
  ] },
  { layout: 'wide-square', works: [
    { title: 'Luminous Echoes', category: 'VOT4 / Quarterfinals HDHR', src: '/graphics/designs/vot4-quarterfinals-banner.webp', alt: 'Luminous Echoes dark scenic tournament banner', layout: 'wide' },
    { title: 'hello & goodbye', category: 'VOT5 / Finals FM3', src: '/graphics/designs/vot5-finals-fm3.webp', alt: 'Blue and white hello and goodbye tournament artwork', layout: 'square' },
  ] },
  { layout: 'wide-square', works: [
    { title: 'Resurrection of Aegis', category: 'VOT5 / Finals TB', src: '/graphics/designs/vot5-finals-tb.webp', alt: 'Resurrection of Aegis tournament banner with an illustrated character', layout: 'wide' },
    { title: 'VOT5.5 / server icon', category: 'tournament identity', src: '/graphics/designs/vot55-server-icon.webp', alt: 'Blue pixel art VOT5.5 server icon', layout: 'square', pixelated: true },
  ] },
  { layout: 'wide-square', works: [
    { title: 'Take me higher', category: 'VOT5 / Semifinals FM2', src: '/graphics/designs/vot5-semifinals-fm2.webp', alt: 'Take me higher geometric tournament banner', layout: 'wide' },
    { title: 'VOT5.5 / staff icon', category: 'tournament identity', src: '/graphics/designs/vot55-staff-icon.webp', alt: 'Purple pixel art VOT5.5 staff icon', layout: 'square', pixelated: true },
  ] },
  { layout: 'wide-square', works: [
    { title: 'Flowers, I gave you', category: 'VOT6 / Semifinals HD2', src: '/graphics/designs/vot6-semifinals-hd2.webp', alt: 'Flowers I gave you tournament title presentation', layout: 'wide' },
    { title: 'Unreal Defiance / staff', category: 'VOT6 / identity', src: '/graphics/designs/vot6-staff-icon.webp', alt: 'Black and white Unreal Defiance staff icon', layout: 'square' },
  ] },
  { layout: 'full', works: [
    { title: 'Unreal Defiance', category: 'VOT6 / identity', src: '/graphics/designs/vot6-banner.webp', alt: 'Black and white Unreal Defiance tournament banner', layout: 'full' },
  ] },
];
