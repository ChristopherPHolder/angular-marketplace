import { findSize, sizeAfter } from './find-size';
import { SizeChart, chartOf } from './size-chart';

const SHIRTS = chartOf(
  {
    name: 'sizes',
    label: 'Sizes',
    type: 'table',
    settings: {
      columns: [
        { name: 'size', label: 'Size' },
        { name: 'chest', label: 'Chest', unit: 'cm' },
        { name: 'waist', label: 'Waist', unit: 'cm' },
      ],
    },
  },
  ['S | 86-94 | 70-78', 'M | 94-102 | 78-86', 'L | 102-110 | 86-94'],
) as SizeChart;

describe(findSize, () => {
  it.each([
    [{ chest: 98 }, 'M'],
    [{ chest: 98, waist: 82 }, 'M'],
    [{ chest: 90, waist: 90 }, 'L'],
    [{ chest: 106, waist: 60 }, 'L'],
  ])('takes for %j size %s, which is nowhere too tight', (mine, name) => {
    expect(findSize(SHIRTS, mine)).toMatchObject({
      is: 'found',
      row: { name },
    });
  });

  it('says how it sits, measure by measure', () => {
    expect(findSize(SHIRTS, { chest: 98, waist: 74 })).toMatchObject({
      sits: [
        { measure: 'chest', how: 'right' },
        { measure: 'waist', how: 'loose' },
      ],
    });
  });

  it('asks how somebody likes it when they are between two', () => {
    const names = (['close', 'normal', 'loose'] as const).map((wish) => {
      const found = findSize(SHIRTS, { chest: 101 }, wish);
      return found?.is === 'found' && [found.row.name, found.next?.name];
    });

    expect(names).toEqual([
      ['M', 'L'],
      ['M', 'L'],
      ['L', 'M'],
    ]);
  });

  it('is honest when nothing fits', () => {
    expect(findSize(SHIRTS, { chest: 98, waist: 120 })).toEqual({
      is: 'too-large',
      measure: 'waist',
    });
    expect(findSize(SHIRTS, { chest: 60 })).toEqual({
      is: 'too-small',
      measure: 'chest',
    });
  });

  it('waits for a measure that counts here', () => {
    expect(findSize(SHIRTS, { foot: 26 })).toBeUndefined();
  });
});

describe(sizeAfter, () => {
  it('counts from the size somebody usually takes', () => {
    expect(sizeAfter(SHIRTS, 'M', 1)?.name).toBe('L');
    expect(sizeAfter(SHIRTS, 'L', 1)).toBeUndefined();
    expect(sizeAfter(SHIRTS, 'XXS', 1)).toBeUndefined();
  });
});
