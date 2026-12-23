import { USUAL_READING, readReading, readingToCss } from './reading';

describe(readReading, () => {
  it('reads the usual way when it can’t make sense of something', () => {
    expect(readReading(undefined)).toEqual(USUAL_READING);
    expect(readReading({ textSize: 'giant', calm: 'yes' })).toEqual(
      USUAL_READING,
    );
  });

  it('keeps what somebody chose', () => {
    const reading = { ...USUAL_READING, textSize: 'large', calm: true };

    expect(readReading(reading)).toEqual(reading);
  });
});

describe(readingToCss, () => {
  it('changes nothing for somebody who reads the usual way', () => {
    expect(readingToCss(USUAL_READING)).toBe('');
  });

  it('makes everything larger and still', () => {
    const css = readingToCss({
      ...USUAL_READING,
      textSize: 'large',
      calm: true,
    });

    expect(css).toContain('font-size:115%');
    expect(css).toContain('--motion:0s');
  });

  it('takes strong colors from the market', () => {
    const css = readingToCss({ ...USUAL_READING, strongContrast: true });

    expect(css).toContain('--color-text-muted:var(--color-text)');
  });
});
