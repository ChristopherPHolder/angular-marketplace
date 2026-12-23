import { AttributeValues } from '@marketplace/core/catalog/util';
import { Lines } from '@marketplace/product/basics/util';
import { findFit } from './find-fit';

const BRAKES: Lines = {
  columns: [
    { name: 'make', label: 'Make', type: 'text' },
    { name: 'model', label: 'Model', type: 'text' },
    { name: 'from', label: 'From', type: 'number' },
    { name: 'to', label: 'To', type: 'number' },
    { name: 'note', label: 'Note', type: 'text' },
  ],
  lines: [
    {
      make: 'Norvik',
      model: 'Trail, Trail Plus',
      from: '2016',
      to: '2019',
      note: '',
    },
    { make: 'Norvik', model: 'City', from: '2020', to: '', note: 'Front only' },
    { make: 'Ostra', model: '', from: '', to: '', note: '' },
  ],
};

describe(findFit, () => {
  it.each<[AttributeValues, string]>([
    [{ make: 'norvik', model: 'Trail Plus', year: 2019 }, 'yes'],
    [{ make: 'Norvik', model: 'Trail', year: 2020 }, 'no'],
    [{ make: 'Norvik', model: 'City', year: 2031 }, 'yes'],
    [{ make: 'Ostra', model: 'Anything' }, 'yes'],
    [{ make: 'Kelda', model: 'Trail', year: 2018 }, 'no'],
  ])('for %j: %s', (says, is) => {
    expect(fit(says).is).toBe(is);
  });

  it('says which facts are missing, only for lines that could fit', () => {
    expect(fit({ make: 'Norvik', model: 'City' })).toEqual({
      is: 'unsure',
      missing: ['year'],
    });
    expect(fit({ make: 'Norvik' })).toEqual({
      is: 'unsure',
      missing: ['model', 'year'],
    });
  });

  it('gives back the line, with what the seller adds to it', () => {
    expect(fit({ make: 'Norvik', model: 'City', year: 2021 })).toMatchObject({
      line: { note: 'Front only' },
    });
  });

  const fit = (says: AttributeValues) =>
    findFit(
      BRAKES,
      says,
      ['make', 'model', 'year'],
      [{ from: 'from', to: 'to', fact: 'year' }],
    );
});
