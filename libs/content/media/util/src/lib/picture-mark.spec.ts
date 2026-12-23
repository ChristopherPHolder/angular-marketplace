import { MARK_KINDS, PictureMark, newMark } from './picture-mark';

const VIEW = { view: { x: 0, y: 0, width: 1, height: 1 }, ratio: 2 };

describe(newMark, () => {
  it('puts it in the middle, and the next one beside it', () => {
    const first = newMark('box', 'red', [], VIEW);
    const second = newMark('box', 'red', [first], VIEW);

    expect(first).toMatchObject({ id: '1', x: 0.35, y: 0.4 });
    expect(second).toMatchObject({ id: '2', x: 0.39, y: 0.44 });
  });

  it('stays where people look when the picture is cut', () => {
    const view = { x: 0.5, y: 0.5, width: 0.5, height: 0.5 };

    for (const kind of MARK_KINDS) {
      const { x, y, width, height } = newMark(kind, 'red', [], {
        view,
        ratio: 1,
      });
      expect(x).toBeGreaterThanOrEqual(0.5);
      expect(y).toBeGreaterThanOrEqual(0.5);
      expect(x + width).toBeLessThanOrEqual(1);
      expect(y + height).toBeLessThanOrEqual(1);
    }
  });

  it('counts on', () => {
    const marks = ['number', 'text', 'number'].reduce(
      (all: readonly PictureMark[], kind) => [
        ...all,
        newMark(kind as PictureMark['kind'], 'red', all, VIEW),
      ],
      [],
    );

    expect(marks.map(({ text }) => text)).toEqual(['1', undefined, '2']);
  });

  it('is round on a wide picture too', () => {
    const { width, height } = newMark('circle', 'red', [], VIEW);

    expect(height).toBe(width * VIEW.ratio);
  });
});
