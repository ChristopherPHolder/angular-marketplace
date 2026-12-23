import { keepSame } from './keep-same';

describe(keepSame, () => {
  const page = {
    title: 'Home',
    parts: [{ name: 'hero' }, { name: 'news', options: { count: 3 } }],
  };

  it('gives back the same thing when nothing changed', () => {
    expect(keepSame(page, structuredClone(page))).toBe(page);
  });

  it('is new only where something changed', () => {
    const next = structuredClone(page);
    next.parts[0].name = 'banner';

    const kept = keepSame(page, next);

    expect(kept).toEqual(next);
    expect(kept).not.toBe(page);
    expect(kept.parts[0]).not.toBe(page.parts[0]);
    expect(kept.parts[1]).toBe(page.parts[1]);
  });

  it('notices what is gone', () => {
    expect(keepSame({ a: 1, b: 2 }, { a: 1 })).toEqual({ a: 1 });
    expect(keepSame([1, 2], [1])).toEqual([1]);
    expect(keepSame({ a: undefined }, { b: undefined })).toEqual({
      b: undefined,
    });
  });
});
