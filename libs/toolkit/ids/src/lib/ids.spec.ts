import { bucketOf, normalizeCode, randomId, readableCode } from './ids';

describe(randomId, () => {
  it('also works where the browser has no randomUUID', () => {
    vi.stubGlobal('crypto', {
      getRandomValues: (bytes: Uint8Array) => bytes.fill(255),
    });
    onTestFinished(() => void vi.unstubAllGlobals());

    expect(randomId()).toBe('ffffffff-ffff-4fff-bfff-ffffffffffff');
  });

  it('is different every time', () => {
    expect(randomId()).not.toBe(randomId());
  });
});

describe(readableCode, () => {
  it('has groups of four without letters that look like numbers', () => {
    expect(readableCode()).toMatch(
      /^[\dA-HJKMNP-TV-Z]{4}-[\dA-HJKMNP-TV-Z]{4}$/,
    );
    expect(readableCode(6)).toHaveLength(7);
  });

  it('survives being typed in differently', () => {
    expect(normalizeCode(' 7kq2 m9xo ')).toBe('7KQ2-M9X0');
    expect(normalizeCode('il00-7777')).toBe('1100-7777');
  });
});

describe(bucketOf, () => {
  it('stays the same for the same id', () => {
    expect(bucketOf('seller:12', 8)).toBe(bucketOf('seller:12', 8));
  });

  it('spreads ids that are nearly the same', () => {
    const buckets = Array.from({ length: 100 }, (_, index) =>
      bucketOf(`seller:${index}`, 8),
    );

    expect(new Set(buckets).size).toBe(8);
  });
});
