import { ask, change, drop, take } from './questions';

const size = { name: 'size', label: 'Size', type: 'size' };

describe('questions', () => {
  it('are asked under a name nothing has yet', () => {
    expect(ask([size], { label: 'Size', type: 'text' })).toEqual([
      size,
      { name: 'size-2', label: 'Size', type: 'text' },
    ]);
  });

  it('are taken over only once', () => {
    expect(take([], size)).toEqual([size]);
    expect(take([size], { ...size, label: 'Another size' })).toEqual([size]);
  });

  it('change where they stand, and go', () => {
    const color = { name: 'color', label: 'Color', type: 'colour' };

    expect(change([size, color], { ...size, unit: 'EU' })).toEqual([
      { ...size, unit: 'EU' },
      color,
    ]);
    expect(drop([size, color], 'size')).toEqual([color]);
  });
});
