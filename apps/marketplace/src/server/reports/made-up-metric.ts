import { madeUpNumber } from './made-up-number';

interface Metric {
  /** On an ordinary day. */
  readonly usual: readonly [min: number, max: number];
  /** Days are added up, unless a sum would make no sense, as with a rating. */
  readonly isAverage?: true;
}

/** Sizes that fit together: more people look at something than buy it. */
const METRICS: Readonly<Record<string, Metric>> = {
  impressions: { usual: [2000, 6000] },
  searches: { usual: [600, 1800] },
  demand: { usual: [600, 1800] },
  views: { usual: [300, 900] },
  visitors: { usual: [200, 600] },
  'search-clicks': { usual: [80, 240] },
  supply: { usual: [20, 80] },
  'bag-adds': { usual: [20, 60] },
  favorites: { usual: [15, 50] },
  orders: { usual: [5, 15] },
  buyers: { usual: [4, 12] },
  shares: { usual: [3, 12] },
  questions: { usual: [2, 8] },
  'repeat-buyers': { usual: [1, 4] },
  'ad-orders': { usual: [1, 4] },
  alerts: { usual: [0, 2] },
  exports: { usual: [0, 2] },
  revenue: { usual: [400, 1500] },
  refunds: { usual: [5, 40] },
  'ad-spend': { usual: [10, 40] },
  rating: { usual: [4.1, 4.7], isAverage: true },
  conversion: { usual: [1.2, 3.5], isAverage: true },
  'click-rate': { usual: [2, 8], isAverage: true },
  position: { usual: [4, 15], isAverage: true },
  'price-index': { usual: [92, 108], isAverage: true },
  'answer-time': { usual: [1, 9], isAverage: true },
  'time-on-page': { usual: [40, 180], isAverage: true },
};
const UNKNOWN: Metric = { usual: [40, 400] };

const metricOf = (name: string): Metric =>
  Object.hasOwn(METRICS, name) ? METRICS[name] : UNKNOWN;

/**
 * One day of a metric. Always the same for the same question.
 * @param about the market, and which part of its business
 */
export function onDay(name: string, about: string, day: string): number {
  const { usual, isAverage } = metricOf(name);
  const key = `${name} ${about}`;
  const level = madeUpNumber(key, ...usual);
  const noise = madeUpNumber(`${key} ${day}`, -0.15, 0.15);
  // A rating of 4.5 is hardly ever 4.8 the day after.
  if (isAverage) return toTenths(level * (1 + noise / 5));

  const date = new Date(day);
  const days = date.getTime() / 86_400_000;
  // Each goes up and down at its own time, or they would all tell one story.
  const start = madeUpNumber(`${key} start`, 0, 2 * Math.PI);
  const wave = 0.15 * Math.sin(days / 14 + start);
  const isWeekend = [0, 6].includes(date.getUTCDay());
  return Math.round(level * (1 + wave + noise) * (isWeekend ? 0.7 : 1));
}

/** Many days as one number. */
export function together(name: string, days: readonly number[]): number {
  const sum = days.reduce((total, one) => total + one, 0);
  return metricOf(name).isAverage && days.length
    ? toTenths(sum / days.length)
    : sum;
}

/** The part of a whole, or what a part has on average. */
export function partOf(name: string, whole: number, share: number): number {
  return metricOf(name).isAverage
    ? toTenths(whole * (0.92 + share / 4))
    : Math.round(whole * share);
}

const toTenths = (value: number) => Math.round(value * 10) / 10;
