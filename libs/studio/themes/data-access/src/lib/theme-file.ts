import { ReadTheme, Theme, readTheme } from '@marketplace/core/theming/util';
import { read, toHex } from '@marketplace/toolkit/colors';

type Tokens = Readonly<Record<string, unknown>>;

/**
 * The theme as a file with design tokens, which design tools read as well.
 * See https://www.designtokens.org
 */
export function toThemeFile(theme: Theme): string {
  const tokens = Object.entries(theme).map(([name, value]) => [
    name,
    toToken(value),
  ]);
  return JSON.stringify(Object.fromEntries(tokens), null, 2) + '\n';
}

/**
 * Reads design tokens, names with values, and CSS variables. Other names stand
 * in `rejected`, so nobody wonders where they went.
 */
export function readThemeFile(file: string): ReadTheme {
  const values = file.trimStart().startsWith('{')
    ? fromTokens(parse(file))
    : fromCss(file);
  return readTheme(values);
}

function toToken(value: string): Tokens {
  if (value.startsWith('#')) {
    const { red, green, blue } = read(value);
    const components = [red, green, blue].map(
      (channel) => Math.round((channel / 255) * 1000) / 1000,
    );
    return token('color', { colorSpace: 'srgb', components, hex: value });
  }
  const amount = /^([\d.]+)(px|rem|ms|s)$/.exec(value);
  if (!amount) return { $value: value };
  const [, number, unit] = amount;
  return token(unit.endsWith('s') ? 'duration' : 'dimension', {
    value: Number(number),
    unit,
  });
}

const token = ($type: string, $value: unknown) => ({ $type, $value });

const isObject = (value: unknown): value is Tokens =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

function parse(file: string): Tokens {
  try {
    return JSON.parse(file);
  } catch {
    return {};
  }
}

/** Design tools put tokens in groups: `color` with `primary` in it is `color-primary`. */
function fromTokens(tokens: Tokens, group = ''): Record<string, unknown> {
  return Object.fromEntries(
    Object.entries(tokens).flatMap(([name, value]) => {
      if (name.startsWith('$')) return [];
      const path = group ? `${group}-${name}` : name;
      if (!isObject(value)) return [[path, value]];
      return '$value' in value
        ? [[path, textOf(value['$value'])]]
        : Object.entries(fromTokens(value, path));
    }),
  );
}

function textOf(value: unknown): unknown {
  if (Array.isArray(value))
    return value.map((one) => (/\s/.test(one) ? `"${one}"` : one)).join(', ');
  if (!isObject(value)) return value;
  if (typeof value['hex'] === 'string') return value['hex'];
  const { components, unit } = value;
  if (Array.isArray(components) && components.length === 3) {
    const [red, green, blue] = components.map((share) => Number(share) * 255);
    return toHex({ red, green, blue, alpha: 1 });
  }
  return unit ? `${value['value']}${unit}` : undefined;
}

const fromCss = (css: string): Record<string, string> =>
  Object.fromEntries(
    [...css.matchAll(/--([\w-]+)\s*:\s*([^;}]+)/g)].map(([, name, value]) => [
      name,
      value.trim(),
    ]),
  );
