import { guessScreen } from './screen-size';

describe(guessScreen, () => {
  it('believes a browser that says it is on a phone', () => {
    expect(guessScreen(headers({ 'sec-ch-ua-mobile': '?1' }))).toBe('phone');
  });

  it('reads the user agent of browsers that say nothing', () => {
    const iPhone = 'Mozilla/5.0 (iPhone; CPU iPhone OS 26_0 like Mac OS X)';

    expect(guessScreen(headers({ 'user-agent': iPhone }))).toBe('phone');
  });

  it('assumes a desktop when it knows nothing', () => {
    expect(guessScreen(headers({}))).toBe('desktop');
  });

  function headers(values: Record<string, string>) {
    return (name: string) => values[name] ?? null;
  }
});
