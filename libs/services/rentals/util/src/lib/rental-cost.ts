import { Listing } from '@marketplace/entities/listing/model';
import {
  Day,
  DayRange,
  addMonths,
  daysBetween,
} from '@marketplace/toolkit/dates';
import { Money } from '@marketplace/toolkit/money';

/** What borrowing something costs. */
export interface RentalCost {
  /** How many nights, weeks or months somebody pays for. */
  readonly count: number;
  readonly total: Money;
  /** Comes back with the thing. */
  readonly deposit: Money;
}

/** In percent of the total. */
const DEPOSIT = 20;
const LEAST_DEPOSIT = 50;

type Rented = Pick<Listing, 'price' | 'per'>;

/** Whether somebody can borrow it for a few days, and not only buy it. */
export function isRentedByDay({ per }: Pick<Listing, 'per'>): boolean {
  return per in UNITS;
}

/**
 * What it costs from one day to another. Weeks and months count once they
 * have started. `undefined` when it isn't rented by the day, or when nobody
 * would have it for a night.
 */
export function rentalCost(
  { price, per }: Rented,
  { from, to }: DayRange,
): RentalCost | undefined {
  const countUnits = UNITS[per];
  if (!countUnits || daysBetween(from, to) < 1) return undefined;
  const count = countUnits(from, to);
  const total = toCents(price.amount * count);
  return {
    count,
    total: { ...price, amount: total },
    deposit: {
      ...price,
      amount: Math.max(LEAST_DEPOSIT, Math.round((total * DEPOSIT) / 100)),
    },
  };
}

const UNITS: Partial<Record<Listing['per'], (from: Day, to: Day) => number>> = {
  night: daysBetween,
  week: (from, to) => Math.ceil(daysBetween(from, to) / 7),
  month: (from, to) => {
    let count = 1;
    while (addMonths(from, count) < to) count++;
    return count;
  },
};

const toCents = (amount: number) => Math.round(amount * 100) / 100;
