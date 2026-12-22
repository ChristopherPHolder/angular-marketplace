import { NAMED_LOOKS, PLAIN_LOOK, colorMatrix, isSameLook } from './color-look';

describe(colorMatrix, () => {
  it('leaves colors alone when nothing is set', () => {
    expect(colorMatrix(PLAIN_LOOK)).toEqual([
      ...[1, 0, 0, 0, 0],
      ...[0, 1, 0, 0, 0],
      ...[0, 0, 1, 0, 0],
      ...[0, 0, 0, 1, 0],
    ]);
  });

  it('makes everything grey without saturation', () => {
    const { red, green, blue } = seen({ saturation: -100 }, [0.9, 0.2, 0.4]);

    expect(green).toBeCloseTo(red, 3);
    expect(blue).toBeCloseTo(red, 3);
  });

  it('keeps the middle where it is while contrast grows', () => {
    expect(seen({ contrast: 50 }, [0.5, 0.2, 0.8])).toEqual({
      red: expect.closeTo(0.5, 3),
      green: expect.closeTo(0.08, 3),
      blue: expect.closeTo(0.92, 3),
    });
  });

  it('is more red and less blue when it is warm', () => {
    const { red, green, blue } = seen({ warmth: 100 }, [0.5, 0.5, 0.5]);

    expect([red, green, blue]).toEqual([
      expect.closeTo(0.6, 3),
      expect.closeTo(0.5, 3),
      expect.closeTo(0.4, 3),
    ]);
  });

  it('has no real black when it is faded', () => {
    expect(seen({ fade: 100 }, [0, 0, 0]).red).toBeGreaterThan(0.2);
  });

  function seen(
    changes: Partial<typeof PLAIN_LOOK>,
    color: readonly [number, number, number],
  ) {
    const matrix = colorMatrix({ ...PLAIN_LOOK, ...changes });
    const [red, green, blue] = [0, 5, 10].map(
      (row) =>
        color.reduce((sum, part, at) => sum + part * matrix[row + at], 0) +
        matrix[row + 4],
    );
    return { red, green, blue };
  }
});

describe('the looks to start from', () => {
  it('begin with none, and each is different', () => {
    expect(NAMED_LOOKS[0].look).toEqual(PLAIN_LOOK);
    for (const [index, { look }] of NAMED_LOOKS.entries()) {
      expect(NAMED_LOOKS.findIndex((one) => isSameLook(one.look, look))).toBe(
        index,
      );
    }
  });
});
