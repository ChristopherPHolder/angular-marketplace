import { chartOf } from './size-chart';

const RINGS = {
  name: 'sizes',
  label: 'Ring sizes',
  type: 'table',
  settings: {
    columns: [
      { name: 'eu', label: 'EU' },
      { name: 'us', label: 'US' },
      { name: 'finger', label: 'Around the finger', unit: 'mm' },
    ],
    standard: ['50 | 5 1/4 | 50', '52 | 6 | 52'],
  },
};
const COLLARS = {
  name: 'sizes',
  label: 'Collars',
  type: 'table',
  settings: {
    columns: [
      { name: 'size', label: 'Size' },
      { name: 'neck', label: 'Neck', unit: 'cm' },
    ],
  },
};

describe(chartOf, () => {
  it('takes what is usual when the seller says nothing', () => {
    const chart = chartOf(RINGS);

    expect(chart?.systems.map(({ name }) => name)).toEqual(['eu', 'us']);
    expect(chart?.measures.map(({ name }) => name)).toEqual(['finger']);
    expect(chart?.rows.map(({ cells }) => cells['us'])).toEqual(['5 1/4', '6']);
  });

  it('lets a size with one number start where the one before ends', () => {
    expect(chartOf(RINGS)?.rows.map(({ spans }) => spans['finger'])).toEqual([
      { from: 4.85, to: 5 },
      { from: 5, to: 5.2 },
    ]);
  });

  it('reads from and to, and leaves out what is no length', () => {
    const chart = chartOf(COLLARS, ['S | 30-36', 'M | 36 – 44', 'L | any']);

    expect(chart?.rows).toMatchObject([
      { name: 'S', spans: { neck: { from: 30, to: 36 } } },
      { name: 'M', spans: { neck: { from: 36, to: 44 } } },
      { name: 'L', spans: {} },
    ]);
  });

  it('is nothing without sizes', () => {
    expect(chartOf(COLLARS)).toBeUndefined();
    expect(chartOf(undefined)).toBeUndefined();
  });
});
