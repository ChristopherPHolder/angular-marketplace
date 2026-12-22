import { Service } from '@angular/core';
import { Money, sumMoney } from '@marketplace/toolkit/money';

/** What a country takes, in percent. Made up, like everything in this demo. */
const RATES: Readonly<Record<string, number>> = {
  AT: 20,
  DE: 19,
  FR: 20,
  NL: 21,
  CH: 8.1,
  NO: 25,
};
const STANDARD_RATE = 20;
/** Between these, nothing is due at the border. */
const ONE_MARKET = ['AT', 'DE', 'FR', 'NL'];
const DUTY_PERCENT = 4;
/** Below this, the border doesn't ask. */
const DUTY_FREE_UNTIL = 150;

export interface TaxEstimate {
  readonly percent: number;
  readonly tax: Money;
  readonly duties: Money;
  readonly total: Money;
}

/** What the state gets when something is bought. */
@Service()
export class TaxesStore {
  readonly countries = Object.keys(RATES);

  /** @param price without tax */
  estimate(price: Money, from: string, to: string): TaxEstimate {
    const percent = RATES[to] ?? STANDARD_RATE;
    const isAbroad =
      from !== to && !(ONE_MARKET.includes(from) && ONE_MARKET.includes(to));
    const isDutiable = isAbroad && price.amount > DUTY_FREE_UNTIL;
    const duties = part(price, isDutiable ? DUTY_PERCENT : 0);
    const tax = part(
      { ...price, amount: price.amount + duties.amount },
      percent,
    );
    return {
      percent,
      tax,
      duties,
      total: sumMoney([price, duties, tax], price.currency),
    };
  }
}

const part = (price: Money, percent: number): Money => ({
  ...price,
  amount: Math.round(price.amount * percent) / 100,
});
