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

  it('writes nothing for a market without a theme', () => {
    expect(toCss({})).toBe('');
  });
});
