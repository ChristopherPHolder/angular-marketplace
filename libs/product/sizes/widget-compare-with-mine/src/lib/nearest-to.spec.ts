import { SizeChart, chartOf } from '@marketplace/product/sizes/util';
import { nearestTo } from './nearest-to';

const BAGS = chartOf(
  {
    name: 'measured',
    label: 'Measured',
    type: 'table',
    settings: {
      columns: [
        { name: 'size', label: 'Size' },
        { name: 'wide', label: 'Width', unit: 'cm' },
        { name: 'high', label: 'Height', unit: 'cm' },
      ],
    },
  },
  ['Day | 30 | 25', 'Travel | 50 | 30', 'Tiny | 18 |'],
) as SizeChart;

describe(nearestTo, () => {
  it('puts the nearest first, and leaves out what nobody can compare', () => {
    const compared = nearestTo(BAGS, { high: 31 });

    expect(compared.map(({ row }) => row.name)).toEqual(['Travel', 'Day']);
    expect(compared[0].differences.map(({ by }) => by)).toEqual([-1]);
  });

  it('is empty until somebody measured something', () => {
    expect(nearestTo(BAGS, {})).toEqual([]);
  });
});
