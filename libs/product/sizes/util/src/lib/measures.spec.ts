import { measuresOf, readMeasures, sizesIn } from './measures';

const sizes = (measure: string) => ({
  label: measure,
  attributes: [
    { name: 'colour', label: 'Colour', type: 'text' },
    {
      name: 'chart',
      label: 'Sizes',
      type: 'table',
      settings: {
        columns: [
          { name: 'size', label: 'Size' },
          { name: measure, label: measure, unit: 'cm' },
        ],
        standard: ['S | 20', 'M | 22'],
      },
    },
  ],
});

describe(sizesIn, () => {
  it('finds every kind with sizes, and asks for a measure once', () => {
    const kinds = sizesIn({
      glove: sizes('hand'),
      mitten: sizes('hand'),
      hat: sizes('head'),
      lamp: { label: 'Lamp', attributes: [] },
    });

    expect(kinds.map(({ type }) => type)).toEqual(['glove', 'mitten', 'hat']);
    expect(measuresOf(kinds).map(({ name }) => name)).toEqual(['hand', 'head']);
  });
});

describe(readMeasures, () => {
  it('only keeps what can be a measure', () => {
    expect(readMeasures({ chest: 96, waist: -3, foot: '26' })).toEqual({
      chest: 96,
    });
    expect(readMeasures('chest')).toEqual({});
  });
});
