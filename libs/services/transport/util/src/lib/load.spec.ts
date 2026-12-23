import { guessLoad } from './load';

describe(guessLoad, () => {
  it('believes what the page says', () => {
    expect(guessLoad({ weight: 62.5 })).toEqual({
      kilograms: 63,
      canRoll: false,
    });
  });

  it('knows that something with a mileage rolls', () => {
    expect(guessLoad({ mileage: 42_000 })).toEqual({
      kilograms: 1400,
      canRoll: true,
    });
  });

  it('leaves homes where they are', () => {
    expect(guessLoad({ rooms: 3 })).toBeUndefined();
  });
});
