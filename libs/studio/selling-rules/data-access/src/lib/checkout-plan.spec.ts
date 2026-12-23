import { CheckoutStep } from '@marketplace/core/configuration/util';
import { canPut, leftOut, put, withoutStep } from './checkout-plan';

const step = (name: string, ...asks: readonly string[]): CheckoutStep => ({
  name,
  asks: asks.map((name) => ({ name })),
});
const namesIn = (steps: readonly CheckoutStep[]) =>
  steps.map(({ asks }) => asks.map(({ name }) => name).join(' '));

const STEPS = [
  step('You', 'fullName', 'phone', 'city'),
  step('Pay', 'wantPay'),
];

describe(put, () => {
  it('moves a question within its step', () => {
    const steps = put(STEPS, { step: 0, index: 0 }, { step: 0, index: 3 });

    expect(namesIn(steps)).toEqual(['phone city fullName', 'wantPay']);
  });

  it('moves it to another step, and out of all of them', () => {
    const phone = { step: 0, index: 1 };

    expect(namesIn(put(STEPS, phone, { step: 1, index: 0 }))).toEqual([
      'fullName city',
      'phone wantPay',
    ]);
    expect(namesIn(put(STEPS, phone, { index: 0 }))).toEqual([
      'fullName city',
      'wantPay',
    ]);
  });

  it('asks what nobody was asked before', () => {
    const index = leftOut(STEPS).findIndex(({ name }) => name === 'taxNumber');

    expect(namesIn(put(STEPS, { index }, { step: 1, index: 1 }))).toEqual([
      'fullName phone city',
      'wantPay taxNumber',
    ]);
  });
});

describe(canPut, () => {
  it('keeps what nobody can buy without', () => {
    expect(canPut(STEPS, { step: 1, index: 0 }, { index: 0 })).toBe(false);
    expect(canPut(STEPS, { step: 0, index: 1 }, { index: 0 })).toBe(true);
  });

  it('knows places that change nothing', () => {
    const phone = { step: 0, index: 1 };

    expect(canPut(STEPS, phone, { step: 0, index: 1 })).toBe(false);
    expect(canPut(STEPS, phone, { step: 0, index: 2 })).toBe(false);
    expect(canPut(STEPS, phone, { step: 0, index: 3 })).toBe(true);
  });
});

describe(withoutStep, () => {
  it('gives its questions to the one beside it', () => {
    expect(namesIn(withoutStep(STEPS, 0))).toEqual([
      'fullName phone city wantPay',
    ]);
    expect(namesIn(withoutStep(STEPS, 1))).toEqual([
      'fullName phone city wantPay',
    ]);
  });
});
