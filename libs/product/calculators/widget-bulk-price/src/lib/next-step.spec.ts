import { nextStep } from './next-step';

const step = (from: number, amount: number) => ({
  from,
  price: { amount, currency: 'EUR' },
});
const STEPS = [step(1, 5), step(10, 4), step(50, 3)];

describe(nextStep, () => {
  it('knows how many are missing', () => {
    expect(nextStep(STEPS, 6)).toEqual({ more: 4, step: STEPS[1], saves: 0 });
  });

  it('knows when more cost less', () => {
    expect(nextStep(STEPS, 9)).toEqual({ more: 1, step: STEPS[1], saves: 5 });
    expect(nextStep(STEPS, 45)).toEqual({ more: 5, step: STEPS[2], saves: 30 });
  });

  it('has nothing more to offer at the best price', () => {
    expect(nextStep(STEPS, 50)).toBeUndefined();
  });
});
