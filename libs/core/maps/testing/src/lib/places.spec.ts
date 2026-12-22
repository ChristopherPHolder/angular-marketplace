import { viewOf } from '@marketplace/core/maps/util';
import { answerPlaces, createFoundPlace, createPlaces } from './places';
import { TOWN_SHAPES } from './town';

describe(createPlaces, () => {
  it('makes the same places every time, all of them apart', () => {
    const places = createPlaces(20);

    expect(places).toEqual(createPlaces(20));
    expect(new Set(places.map(({ id }) => id)).size).toBe(20);
    expect(
      new Set(places.map(({ coordinates }) => JSON.stringify(coordinates)))
        .size,
    ).toBe(20);
  });
});

describe(answerPlaces, () => {
  it('knows only the places it was given', () => {
    const answer = answerPlaces([
      createFoundPlace('Harbour street'),
      createFoundPlace('Mill lane'),
    ]);

    expect(answer({ params: { text: 'mill' } })).toHaveLength(1);
    expect(answer({ params: { text: 'castle' } })).toEqual([]);
  });
});

describe('TOWN_SHAPES', () => {
  it('is about the size of a town', () => {
    const points = TOWN_SHAPES.flatMap((shape) => shape.points);

    const view = viewOf(points, { width: 640, height: 400 });

    expect(view?.zoom).toBeGreaterThan(11);
  });
});
