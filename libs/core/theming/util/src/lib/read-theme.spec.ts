import { readTheme } from './read-theme';

describe(readTheme, () => {
  it('keeps every kind of value a theme can have', () => {
    const values = {
      'color-text': '#16181d',
      radius: '12px',
      space: '0.25rem',
      shadow: '0 2px 12px rgb(0 0 0 / 12%), inset 0 0 1px #000',
      'font-heading': '"Open Sans", Fraunces, sans-serif',
      motion: '150ms',
    };

    expect(readTheme(values)).toEqual({ theme: values, rejected: [] });
  });

  it('leaves out names the app does not know', () => {
    expect(readTheme({ 'color-hover': '#ffffff', toString: '1px' })).toEqual({
      theme: {},
      rejected: ['color-hover', 'toString'],
    });
  });

  it('leaves out values that could do more than style', () => {
    const { theme, rejected } = readTheme({
      'color-text': 'url(https://tracker.invalid/pixel)',
      'color-surface': '#fff; background: url(//tracker.invalid)',
      shadow: '0 0 1px url(//tracker.invalid)',
      'font-body': 'x}</style><script>alert(1)</script>',
      'font-heading': 'x; } body { display: none',
      radius: 'expression(alert(1))',
      space: 'var(--secret)',
      motion: '1s/**/',
    });

    expect(theme).toEqual({});
    expect(rejected).toHaveLength(8);
  });

  it('gives a length without a unit one, so it can be calculated with', () => {
    expect(readTheme({ radius: '0' }).theme).toEqual({ radius: '0px' });
  });

  it('makes text on a light brand color dark', () => {
    expect(readTheme({ 'color-primary': '#ffd400' }).theme).toEqual({
      'color-primary': '#ffd400',
      'color-on-primary': '#000000',
    });
  });

  it('leaves the color of that text alone when the market chose one', () => {
    const values = {
      'color-primary': '#ffd400',
      'color-on-primary': '#222222',
    };

    expect(readTheme(values).theme).toEqual(values);
  });
});
