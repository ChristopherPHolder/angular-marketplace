import { inspectionPlan, inspectionTimes } from './inspections';

describe(inspectionPlan, () => {
  it('finds the one an address names', () => {
    expect(inspectionPlan('check')).toMatchObject({
      name: 'The full check',
      price: 189,
    });
  });

  it.each([undefined, 'free'])('starts with the smallest for %s', (id) => {
    expect(inspectionPlan(id).name).toBe('A good look');
  });
});

describe(inspectionTimes, () => {
  it('lasts as long as the plan says, also past midnight', () => {
    expect(
      inspectionTimes(
        inspectionPlan('check'),
        new Date('2026-05-04T23:00:00.000Z'),
      ),
    ).toEqual({
      startsAt: '2026-05-04T23:00:00.000Z',
      endsAt: '2026-05-05T00:30:00.000Z',
    });
  });
});
