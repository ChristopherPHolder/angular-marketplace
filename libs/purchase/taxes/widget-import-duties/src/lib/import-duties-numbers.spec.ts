import { workOutImportDuties } from './import-duties-numbers';

describe(workOutImportDuties, () => {
  it('works it out', () => {
    expect(
      workOutImportDuties({
        value: 400,
        delivery: 25,
        duty: 4,
        rate: 19,
      }),
    ).toEqual({
      total: expect.closeTo(525.98, 1),
      duties: expect.closeTo(17, 1),
      tax: expect.closeTo(83.98, 1),
    });
  });

  it('follows what somebody changes', () => {
    expect(
      workOutImportDuties({
        value: 100,
        delivery: 25,
        duty: 4,
        rate: 19,
      }),
    ).toEqual({
      total: expect.closeTo(148.75, 1),
      duties: expect.closeTo(0, 1),
      tax: expect.closeTo(23.75, 1),
    });
  });
});
