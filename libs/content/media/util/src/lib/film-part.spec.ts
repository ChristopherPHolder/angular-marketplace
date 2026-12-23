import { fitPart, momentsOf } from './film-part';

describe(fitPart, () => {
  it('stays inside of the film', () => {
    expect(fitPart({ from: -2, to: 40 }, 24)).toEqual({ from: 0, to: 24 });
  });

  it('never gets too short, whichever end somebody pulls', () => {
    expect(fitPart({ from: 9.8, to: 10 }, 24, 'from')).toEqual({
      from: 9,
      to: 10,
    });
    expect(fitPart({ from: 9.8, to: 10 }, 24, 'to')).toEqual({
      from: 9.8,
      to: 10.8,
    });
  });

  it('takes all of a film that is very short', () => {
    expect(fitPart({ from: 0.2, to: 0.4 }, 0.5)).toEqual({ from: 0, to: 0.5 });
  });
});

describe(momentsOf, () => {
  it('spreads them evenly', () => {
    expect(momentsOf(24, 4)).toEqual([3, 9, 15, 21]);
  });
});
