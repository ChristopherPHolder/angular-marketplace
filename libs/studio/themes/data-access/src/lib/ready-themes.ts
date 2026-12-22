import { Theme } from '@marketplace/core/theming/util';

export interface ReadyTheme {
  readonly name: string;
  readonly mood: string;
  readonly theme: Theme;
}

const SANS = '"Avenir Next", "Segoe UI", sans-serif';
const SERIF = '"Iowan Old Style", "Palatino Linotype", Georgia, serif';
const ROUND = '"SF Pro Rounded", "Nunito Sans", system-ui, sans-serif';
const PLAIN = 'system-ui, "Segoe UI", sans-serif';

/** Themes to start from. All of them can be read by everybody, see the test. */
export const READY_THEMES: readonly ReadyTheme[] = [
  {
    name: 'Harbour',
    mood: 'Calm and wide',
    theme: {
      'color-primary': '#1f4e5f',
      'color-background': '#ffffff',
      'color-surface': '#eef3f4',
      'color-text': '#14242a',
      'color-text-muted': '#4b5f66',
      'color-border': '#c8d5d9',
      'color-focus': '#a34a00',
      radius: '8px',
      shadow: '0 4px 20px rgb(20 36 42 / 12%)',
      'font-body': SANS,
      'font-heading': SANS,
    },
  },
  {
    name: 'Orchard',
    mood: 'Warm and round',
    theme: {
      'color-primary': '#3f6b22',
      'color-background': '#fffdf7',
      'color-surface': '#f5f0e2',
      'color-text': '#262b1c',
      'color-text-muted': '#5c6150',
      'color-border': '#d9d3bf',
      'color-focus': '#8c3d0f',
      radius: '18px',
      shadow: '0 6px 18px rgb(38 43 28 / 12%)',
      'font-body': ROUND,
      'font-heading': ROUND,
    },
  },
  {
    name: 'Ledger',
    mood: 'Sober, with sharp corners',
    theme: {
      'color-primary': '#22262b',
      'color-background': '#ffffff',
      'color-surface': '#f3f4f5',
      'color-text': '#16181b',
      'color-text-muted': '#555b63',
      'color-border': '#cfd3d8',
      'color-focus': '#0a58ca',
      radius: '0px',
      shadow: 'none',
      'font-body': PLAIN,
      'font-heading': PLAIN,
    },
  },
  {
    name: 'Night train',
    mood: 'Dark, with bright signs',
    theme: {
      'color-primary': '#ffb454',
      'color-on-primary': '#1c1408',
      'color-background': '#12141a',
      'color-surface': '#1d2029',
      'color-text': '#f1f2f6',
      'color-text-muted': '#a9afbf',
      'color-border': '#363b48',
      'color-success': '#6fd08c',
      'color-warning': '#ffc56b',
      'color-danger': '#ff8f85',
      'color-focus': '#8ab8ff',
      radius: '12px',
      shadow: '0 10px 30px rgb(0 0 0 / 55%)',
      'font-body': SANS,
      'font-heading': SANS,
    },
  },
  {
    name: 'Reading room',
    mood: 'Paper, ink and a little red',
    theme: {
      'color-primary': '#8f1d2c',
      'color-background': '#fbf8f1',
      'color-surface': '#f1ebdd',
      'color-text': '#201c17',
      'color-text-muted': '#5f574b',
      'color-border': '#d8cfbd',
      'color-focus': '#1a4f8b',
      radius: '2px',
      shadow: '0 3px 14px rgb(32 28 23 / 12%)',
      'font-body': SERIF,
      'font-heading': SERIF,
    },
  },
  {
    name: 'Playground',
    mood: 'Loud, soft and quick',
    theme: {
      'color-primary': '#6a2fd6',
      'color-background': '#ffffff',
      'color-surface': '#f4effe',
      'color-text': '#1f1633',
      'color-text-muted': '#5d5376',
      'color-border': '#d9cdf3',
      'color-focus': '#b0135e',
      radius: '24px',
      shadow: '0 8px 24px rgb(106 47 214 / 18%)',
      'font-body': ROUND,
      'font-heading': ROUND,
      motion: '260ms',
    },
  },
];
