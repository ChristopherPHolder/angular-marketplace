import { nameOf, readThings } from './thing';

const BIKE = {
  label: 'Bike',
  attributes: ['make', 'model', 'year', 'color'].map((name) => ({
    name,
    label: name,
    type: 'text',
  })),
};

describe(nameOf, () => {
  it.each([
    [{ name: 'Rusty', says: { make: 'Norvik' } }, 'Rusty'],
    [
      {
        name: '',
        says: { make: 'Norvik', model: 'Trail', year: 2019, color: 'Red' },
      },
      'Norvik Trail 2019',
    ],
    [{ name: '', says: { year: 2019 } }, '2019'],
    [{ name: '', says: {} }, 'Bike'],
  ])('calls %j “%s”', (thing, name) => {
    expect(nameOf({ id: '1', kind: 'bike', ...thing }, BIKE)).toBe(name);
  });
});

describe(readThings, () => {
  it('keeps only what is a thing', () => {
    const thing = { id: '1', kind: 'bike', name: '', says: {} };

    expect(readThings([thing, null, { id: 3 }, { ...thing, says: 1 }])).toEqual(
      [thing],
    );
    expect(readThings('bike')).toEqual([]);
  });
});
