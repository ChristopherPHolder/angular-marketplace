import { listingVariants } from '@marketplace/entities/listing/model';
import {
  NO_VERSIONS,
  combine,
  leftInAll,
  versionsIn,
  withVersions,
} from './versions';

const CHOICES = [
  { name: 'Colour', values: ['Moss', 'Sand'] },
  { name: 'Size', values: ['M', 'L'] },
];

describe(combine, () => {
  it('has every combination', () => {
    const { versions } = combine(NO_VERSIONS, CHOICES);

    expect(versions.map(({ values }) => values.join(' '))).toEqual([
      'Moss M',
      'Moss L',
      'Sand M',
      'Sand L',
    ]);
  });

  it('keeps what was known about one when a size comes in', () => {
    const before = combine(NO_VERSIONS, CHOICES);
    const stocked = {
      ...before,
      versions: before.versions.with(1, { values: ['Moss', 'L'], left: 4 }),
    };

    const after = combine(stocked, [
      CHOICES[0],
      { name: 'Size', values: ['M', 'L', 'XL'] },
    ]);

    expect(after.versions).toHaveLength(6);
    expect(leftInAll(after)).toBe(4);
  });

  it('has none while nobody named a value', () => {
    expect(
      combine(NO_VERSIONS, [{ name: 'Size', values: [] }]).versions,
    ).toEqual([]);
  });
});

describe(withVersions, () => {
  it('writes them the way the listing page reads them', () => {
    const attributes = withVersions(
      { material: 'Wool' },
      {
        choices: CHOICES,
        colors: { Moss: '#6b7d4f' },
        versions: [
          { values: ['Moss', 'M'], left: 3, amount: 95, picture: 1 },
          { values: ['Sand', 'M'], left: 0 },
        ],
      },
    );

    expect(attributes['material']).toBe('Wool');
    expect(
      listingVariants({ attributes, price: { amount: 80, currency: 'EUR' } }),
    ).toMatchObject([
      {
        options: { Colour: 'Moss', Size: 'M' },
        left: 3,
        image: 1,
        price: { amount: 95 },
        colors: { Moss: '#6b7d4f' },
      },
      { options: { Colour: 'Sand', Size: 'M' }, isAvailable: false },
    ]);
  });

  it('comes back the same', () => {
    const written = combine(NO_VERSIONS, CHOICES);

    expect(versionsIn(withVersions({}, written))).toEqual(written);
  });

  it('leaves nothing behind where there is only one', () => {
    expect(withVersions({ variants: ['Size=M | 1'] }, NO_VERSIONS)).toEqual({});
  });
});
