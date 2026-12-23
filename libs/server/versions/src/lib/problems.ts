import { MarketConfiguration } from '@marketplace/core/configuration/util';
import {
  ThemeName,
  findContrastProblems,
  readTheme,
} from '@marketplace/core/theming/util';
import { SectionName } from './sections';

/** Why something can't be published, for the people in the studio. */
export interface Problem {
  readonly section: SectionName;
  readonly text: string;
}

const COLORS: Partial<Record<ThemeName, string>> = {
  'color-primary': 'the main color',
  'color-on-primary': 'text on buttons',
  'color-background': 'the background',
  'color-surface': 'panels',
  'color-text': 'text',
  'color-text-muted': 'quiet text',
  'color-success': 'good news',
  'color-warning': 'warnings',
  'color-danger': 'errors',
  'color-focus': 'the line around what is selected',
};
const nameOf = (color: ThemeName) => COLORS[color] ?? color;

/** Accessibility isn't up to a market: what people can't read stays a draft. */
export function problemsIn({ theme }: MarketConfiguration): readonly Problem[] {
  const { theme: known, rejected } = readTheme(theme);
  return [
    ...rejected.map((name) => `The theme can't use what is in "${name}"`),
    ...findContrastProblems(known).map(
      ({ color, on, contrast, needed, atNight }) =>
        `${capital(nameOf(color))} on ${nameOf(on)} is hard to read${atNight ? ' at night' : ''}: ${contrast.toFixed(1)}, and it takes ${needed}`,
    ),
  ].map((text) => ({ section: 'theme', text }));
}

const capital = (text: string) => text[0].toUpperCase() + text.slice(1);
