import type { ListingType } from '@marketplace/core/configuration/util';
import { EMPTY_EDITOR, EditorValues } from './editor-values';
import { readinessOf } from './readiness';

const FLAT: ListingType = {
  label: 'Flat',
  attributes: [
    { name: 'rooms', label: 'Rooms', type: 'number', required: true },
    { name: 'balcony', label: 'Balcony', type: 'yes-or-no' },
  ],
};
const photo = { src: '/one.jpg', alt: 'The kitchen', width: 800, height: 600 };

const ENOUGH: EditorValues = {
  ...EMPTY_EDITOR,
  type: 'flat',
  categoryId: 'demo:1',
  title: 'Flat',
  attributes: { rooms: 3 },
  pictures: [photo],
  amount: 900,
  location: {
    city: 'Harlow',
    country: 'GB',
    coordinates: { latitude: 1, longitude: 2 },
  },
};

describe(readinessOf, () => {
  it('asks for what is needed before what only helps', () => {
    const { hints, canPublish } = readinessOf(EMPTY_EDITOR, undefined);

    expect(canPublish).toBe(false);
    expect(hints[0].isNeeded).toBe(true);
    expect(hints.at(-1)?.isNeeded).toBe(false);
  });

  it('lets a plain one out, and still knows how to make it better', () => {
    const { hints, canPublish, score } = readinessOf(ENOUGH, FLAT);

    expect(canPublish).toBe(true);
    expect(score).toBeLessThan(80);
    expect(hints.map(({ part }) => part)).toContain('photos');
  });

  it('counts the questions of the market that are open', () => {
    const { hints } = readinessOf({ ...ENOUGH, attributes: {} }, FLAT);

    expect(hints[0]).toMatchObject({
      part: 'details',
      values: { count: 1 },
      isNeeded: true,
    });
  });

  it('has nothing to say about a very good one', () => {
    const { hints, score } = readinessOf(
      {
        ...ENOUGH,
        title: 'Bright flat near the harbour',
        description: 'word '.repeat(40),
        attributes: { rooms: 3, balcony: false },
        pictures: Array.from({ length: 5 }, () => photo),
      },
      FLAT,
    );

    expect(hints).toEqual([]);
    expect(score).toBe(100);
  });

  it('needs no price where people ask for it', () => {
    const { hints } = readinessOf(
      { ...ENOUGH, amount: null, saleMode: 'contact' },
      FLAT,
    );

    expect(hints.map(({ part }) => part)).not.toContain('price');
  });
});
