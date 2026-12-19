export const PIGMENTS = ['sage', 'crimson', 'sulfur', 'cobalt'] as const;

export type Pigment = (typeof PIGMENTS)[number];

export const DEFAULT_PIGMENT: Pigment = 'crimson';

export const SWATCH_HEX: Record<Pigment, string> = {
  sage: '#CFEFA0',
  crimson: '#D61F26',
  sulfur: '#E2DC52',
  cobalt: '#5B8CFF',
};

export interface SpotEntry {
  spot: string;
  ink: string;
  text: string;
  line: string;
  rgb: [number, number, number];
}

export const SPOT_PALETTE: Record<
  Pigment,
  { dark: SpotEntry; light: SpotEntry }
> = {
  sage: {
    dark: {
      spot: '#CFEFA0',
      ink: '#080808',
      text: '#CFEFA0',
      line: 'rgba(8,8,8,0.28)',
      rgb: [207, 239, 160],
    },
    light: {
      spot: '#2E6F40',
      ink: '#F8F8F6',
      text: '#2E6F40',
      line: 'rgba(248,248,246,0.34)',
      rgb: [46, 111, 64],
    },
  },
  crimson: {
    dark: {
      spot: '#C41920',
      ink: '#F8F8F6',
      text: '#F04B52',
      line: 'rgba(248,248,246,0.32)',
      rgb: [240, 75, 82],
    },
    light: {
      spot: '#C41920',
      ink: '#F8F8F6',
      text: '#C41920',
      line: 'rgba(248,248,246,0.34)',
      rgb: [196, 25, 32],
    },
  },
  sulfur: {
    dark: {
      spot: '#E2DC52',
      ink: '#080808',
      text: '#E2DC52',
      line: 'rgba(8,8,8,0.28)',
      rgb: [226, 220, 82],
    },
    light: {
      spot: '#E2DC52',
      ink: '#080808',
      text: '#6B6000',
      line: 'rgba(8,8,8,0.28)',
      rgb: [107, 96, 0],
    },
  },
  cobalt: {
    dark: {
      spot: '#5B8CFF',
      ink: '#080808',
      text: '#5B8CFF',
      line: 'rgba(8,8,8,0.28)',
      rgb: [91, 140, 255],
    },
    light: {
      spot: '#1D4ED8',
      ink: '#F8F8F6',
      text: '#1D4ED8',
      line: 'rgba(248,248,246,0.32)',
      rgb: [29, 78, 216],
    },
  },
};

export const CHANNEL_COLORS: Record<
  'dark' | 'light',
  Record<Pigment, string>
> = {
  dark: {
    sage: '#CFEFA0',
    crimson: '#F04B52',
    sulfur: '#E2DC52',
    cobalt: '#5B8CFF',
  },
  light: {
    sage: '#2E6F40',
    crimson: '#C41920',
    sulfur: '#6B6000',
    cobalt: '#1D4ED8',
  },
};

export function applyPigmentAttribute(pigment: Pigment) {
  if (typeof document !== 'undefined') {
    document.documentElement.dataset.pigment = pigment;
  }
}
