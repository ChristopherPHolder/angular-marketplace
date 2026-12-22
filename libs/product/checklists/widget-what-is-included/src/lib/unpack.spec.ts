import { Lines, NO_LINES } from '@marketplace/product/basics/util';
import { unpack } from './unpack';

const COINS: Lines = {
  columns: [
    { name: 'what', label: 'What', type: 'text' },
    { name: 'state', label: 'State', type: 'text' },
    { name: 'comes', label: 'Comes with it', type: 'yes-no' },
  ],
  lines: [
    { what: 'Case', state: 'Worn', comes: 'yes' },
    { what: 'Certificate', state: '', comes: 'no' },
    { what: 'Outer box', state: '', comes: '' },
  ],
};

describe(unpack, () => {
  it('goes by the yes or no of each line', () => {
    expect(unpack(COINS, [], [])).toEqual({
      included: [
        { name: 'Case', notes: [{ label: 'State', text: 'Worn' }] },
        { name: 'Outer box', notes: [] },
      ],
      missing: [{ name: 'Certificate', notes: [] }],
    });
  });

  it.each([
    ['Charger (EU plug)', []],
    ['USB charger', []],
    ['Two chargers', []],
    ['Discharger', ['Charger']],
    ['Cable', ['Charger']],
  ])('expects a charger, and finds “%s”', (written, missing) => {
    const { missing: found } = unpack(NO_LINES, [written], ['Charger']);

    expect(found.map(({ name }) => name)).toEqual(missing);
  });

  it('says once that something does not come along', () => {
    const { missing } = unpack(COINS, [], ['Certificate', 'Case', 'Papers']);

    expect(missing.map(({ name }) => name)).toEqual(['Certificate', 'Papers']);
  });
});
