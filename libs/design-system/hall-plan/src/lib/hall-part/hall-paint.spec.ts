import { placesOfPart } from '../places/places';
import { paintPlaces } from './hall-paint';

describe(paintPlaces, () => {
  it('draws 3,000 places as a few shapes', () => {
    const places = placesOfPart({
      kind: 'rows',
      id: 'A',
      name: 'Arena',
      at: { x: 40, y: 4 },
      rows: Array.from({ length: 50 }, (_, row) => ({
        name: `${row + 1}`,
        seats: 60,
      })),
    });

    const looks = paintPlaces(places, {
      colors: [
        { id: 'front', places: ['A/1', 'A/2'], color: 'gold' },
        { id: 'rest', places: ['A'], color: 'teal' },
      ],
      states: new Map([
        ['A/1/3', 'taken'],
        ['A/9/3', 'held'],
      ]),
    });

    expect(looks.map(({ state, color }) => `${state} ${color}`)).toEqual([
      'open gold',
      'taken gold',
      'open teal',
      'held teal',
    ]);
  });

  it('never offers a blocked place', () => {
    const places = placesOfPart({
      kind: 'table',
      shape: 'round',
      id: 'T1',
      name: 'Table 1',
      at: { x: 4, y: 4 },
      seats: 2,
      marks: [{ seat: 2, mark: 'blocked' }],
    });

    expect(paintPlaces(places, {}).map(({ state }) => state)).toEqual([
      'open',
      'taken',
    ]);
  });
});
