import { motionDuration, parseDuration } from './duration';

describe(parseDuration, () => {
  it.each([
    ['0.3s', 300],
    [' 150ms', 150],
    ['0s', 0],
    ['fast', undefined],
  ])('reads "%s" as %s', (css, milliseconds) => {
    expect(parseDuration(css)).toBe(milliseconds);
  });
});

describe(motionDuration, () => {
  afterEach(() => vi.unstubAllGlobals());

  it("takes the theme's own speed", () => {
    expect(motionDuration(elementWith('500ms'))).toBe(500);
  });

  it('is nothing for people who asked for less movement', () => {
    vi.stubGlobal('matchMedia', () => ({ matches: true }));

    expect(motionDuration(elementWith('500ms'))).toBe(0);
  });

  function elementWith(motion: string) {
    const element = document.createElement('div');
    element.style.setProperty('--motion', motion);
    return element;
  }
});
