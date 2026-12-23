import { workOutWhatItSaves } from './what-it-saves-numbers';

describe(workOutWhatItSaves, () => {
  it('works it out', () => {
    expect(
      workOutWhatItSaves({
        saved: 150,
        price: 0.35,
        years: 8,
      }),
    ).toEqual({
      total: expect.closeTo(420, 1),
      yearly: expect.closeTo(52.5, 1),
    });
  });

  it('follows what somebody changes', () => {
    expect(
      workOutWhatItSaves({
        saved: 150,
        price: 0.35,
        years: 12,
      }),
    ).toEqual({
      total: expect.closeTo(630, 1),
      yearly: expect.closeTo(52.5, 1),
    });
  });
});
