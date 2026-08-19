export type SceneLayer = 'BG' | 'MID' | 'FG-ATMO' | 'CHAR';

export type MusicCue =
  | 'soft-piano'
  | 'piano-ambient'
  | 'near-silent'
  | 'ambient-waves'
  | 'piano-return';

export interface SceneConfig {
  id: string;
  name: string;
  pinHeightVh: number;
  layers: SceneLayer[];
  hasCustomShader: string[];
  isHingeTransition: boolean;
  isQuietScene: boolean;
  musicCue: MusicCue;
}

export const scenes: SceneConfig[] = [
  {
    id: '01',
    name: 'Cover',
    pinHeightVh: 150,
    layers: ['BG'],
    hasCustomShader: ['starfield', 'bloom'],
    isHingeTransition: true,
    isQuietScene: false,
    musicCue: 'soft-piano'
  },
  {
    id: '02',
    name: 'PehlaPanna',
    pinHeightVh: 200,
    layers: ['BG', 'CHAR'],
    hasCustomShader: ['grain'],
    isHingeTransition: false,
    isQuietScene: false,
    musicCue: 'piano-ambient'
  },
  {
    id: '03',
    name: 'Baarish',
    pinHeightVh: 250,
    layers: ['BG', 'MID', 'FG-ATMO'],
    hasCustomShader: ['rain'],
    isHingeTransition: false,
    isQuietScene: false,
    musicCue: 'piano-ambient'
  },
  {
    id: '04',
    name: 'TumKehtiHo',
    pinHeightVh: 180,
    layers: ['MID', 'CHAR'],
    hasCustomShader: ['starfield'],
    isHingeTransition: false,
    isQuietScene: true,
    musicCue: 'near-silent'
  },
  {
    id: '05',
    name: 'TumhariAankhein',
    pinHeightVh: 300,
    layers: ['CHAR'],
    hasCustomShader: ['pageCurl'],
    isHingeTransition: false,
    isQuietScene: false,
    musicCue: 'piano-ambient'
  },
  {
    id: '06',
    name: 'WohZulfein',
    pinHeightVh: 200,
    layers: ['CHAR'],
    hasCustomShader: ['blurFocus'],
    isHingeTransition: false,
    isQuietScene: true,
    musicCue: 'near-silent'
  },
  {
    id: '07',
    name: 'TumhariMaujoodgi',
    pinHeightVh: 250,
    layers: ['BG', 'MID', 'FG-ATMO'],
    hasCustomShader: ['wave'],
    isHingeTransition: false,
    isQuietScene: false,
    musicCue: 'ambient-waves'
  },
  {
    id: '08',
    name: 'Dooriyan',
    pinHeightVh: 200,
    layers: ['MID'],
    hasCustomShader: ['bloom'],
    isHingeTransition: false,
    isQuietScene: false,
    musicCue: 'ambient-waves'
  },
  {
    id: '09',
    name: 'PhirBhi',
    pinHeightVh: 150,
    layers: [],
    hasCustomShader: [],
    isHingeTransition: false,
    isQuietScene: true,
    musicCue: 'near-silent'
  },
  {
    id: '10',
    name: 'TheBook',
    pinHeightVh: 250,
    layers: ['MID', 'CHAR'],
    hasCustomShader: ['pageCurl'],
    isHingeTransition: true,
    isQuietScene: false,
    musicCue: 'piano-return'
  },
  {
    id: '11',
    name: 'HarPanna',
    pinHeightVh: 200,
    layers: ['MID'],
    hasCustomShader: ['pageCurl'],
    isHingeTransition: false,
    isQuietScene: false,
    musicCue: 'piano-return'
  },
  {
    id: '12',
    name: 'Ending',
    pinHeightVh: 180,
    layers: ['BG'],
    hasCustomShader: ['bloom'],
    isHingeTransition: true,
    isQuietScene: true,
    musicCue: 'piano-return'
  }
];

export const getSceneById = (id: string): SceneConfig | undefined => {
  return scenes.find((s) => s.id === id);
};
