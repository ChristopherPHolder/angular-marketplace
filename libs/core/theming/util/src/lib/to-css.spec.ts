import { toCss } from './to-css';

describe(toCss, () => {
  it('writes the theme as variables', () => {
    expect(toCss({ 'color-primary': '#6b4226', radius: '12px' })).toBe(
      ':root{--color-primary:#6b4226;--radius:12px}',
    );
  });

  it('lets people who want less movement have it', () => {
    expect(toCss({ motion: '400ms' })).toBe(
      ':root{--motion:400ms}@media (prefers-reduced-motion:reduce){:root{--motion:0s}}',
    );
  });

  it('tells the browser whether its own parts have to be dark', () => {
    expect(toCss({ 'color-background': '#12141a' })).toBe(
      ':root{--color-background:#12141a;color-scheme:dark}',
    );
    expect(toCss({ 'color-background': '#fffdf7' })).toContain(
      'color-scheme:light',
    );
  });

  it('has other colors at night, for a dark device or somebody who asked', () => {
    const css = toCss({
      'color-primary': '#1f4e5f',
      'night-color-background': '#12141a',
      radius: '4px',
    });

    const night =
      '{--color-primary:#1f4e5f;--color-background:#12141a;color-scheme:dark}';
    expect(css).toBe(
      ':root{--color-primary:#1f4e5f;--radius:4px}' +
        `@media (prefers-color-scheme:dark){:root:not([data-appearance=day])${night}}` +
        `:root[data-appearance=night]${night}`,
    );
  });

  it('writes nothing for a market without a theme', () => {
    expect(toCss({})).toBe('');
  });
});
