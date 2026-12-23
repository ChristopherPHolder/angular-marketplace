import { Money, percentageOf } from '@marketplace/toolkit/money';
import { SettingDocument } from './personal-layers';

/** What a group, or one person, pays less. The server applies the same. */
export interface PriceTerms {
  readonly percentOff: number;
  /** What to call it, such as `Trade price`. */
  readonly label: string;
}

/** More than this is a mistake, not an offer. */
const MOST_OFF = 90;

export function readPriceTerms(values: SettingDocument): PriceTerms {
  const { percentOff, label } = values;
  const off = Number(percentOff);
  return {
    percentOff: Number.isFinite(off) ? Math.min(Math.max(off, 0), MOST_OFF) : 0,
    label: typeof label === 'string' && label ? label : 'Your price',
  };
}

export function priceFor(price: Money, { percentOff }: PriceTerms): Money {
  return percentOff ? percentageOf(price, 100 - percentOff) : price;
}
