import { planEntrance } from './entrance';

describe(planEntrance, () => {
  it('starts later for things further down the row, up to a point', () => {
    expect(delayAt(0)).toBe(0);
    expect(delayAt(2)).toBe(200);
    expect(delayAt(50)).toBe(delayAt(8));
  });

  it('slides from the side it is asked to', () => {
    const plan = planEntrance('slide', 300, { from: 'left' });

    expect(plan?.keyframes[0]).toEqual({
      opacity: 0,
      transform: 'translateX(-3rem)',
    });
    expect(plan?.timing.delay).toBe(0);
  });

  it('is nothing when the market or the theme wants no movement', () => {
    expect(planEntrance('nothing', 300)).toBeUndefined();
    expect(planEntrance('slide', 0)).toBeUndefined();
  });

  function delayAt(index: number) {
    return planEntrance('one-after-another', 300, { index })?.timing.delay;
  }
});
