import {
  METRICS,
  MetricName,
  metricDefinition,
} from '@marketplace/core/reporting/util';
import { madeUpNumber } from './made-up-number';

type Usual = readonly [min: number, max: number];

/** For one seller on an ordinary day. More people look at something than buy it. */
const USUAL: Readonly<Partial<Record<MetricName, Usual>>> = {
  impressions: [2000, 6000],
  searches: [600, 1800],
  demand: [600, 1800],
  views: [300, 900],
  visitors: [200, 600],
  'new-visitors': [90, 260],
  'search-clicks': [80, 240],
  'missed-searches': [20, 60],
  supply: [20, 80],
  'bag-adds': [20, 60],
  favorites: [15, 50],
  checkouts: [16, 19],
  orders: [5, 15],
  buyers: [4, 12],
  shares: [3, 12],
  questions: [2, 8],
  'repeat-buyers': [1, 4],
  'ad-orders': [1, 4],
  'sign-ups': [6, 20],
  'new-listings': [3, 9],
  'active-sellers': [2, 5],
  cases: [1, 4],
  claims: [0.3, 1.2],
  'open-claims': [2, 6],
  'widget-views': [900, 2600],
  'widget-clicks': [70, 210],
  revenue: [400, 1500],
  refunds: [5, 40],
  'ad-spend': [10, 40],
  'average-order': [48, 120],
  'cost-per-account': [2, 7],
  'sell-through': [22, 48],
  rating: [4.1, 4.7],
  conversion: [1.2, 3.5],
  'click-rate': [2, 8],
  position: [4, 15],
  'price-index': [92, 108],
  'answer-time': [1, 9],
  'time-on-page': [40, 180],
};
const UNKNOWN: Usual = [40, 400];

const isKnown = (name: string): name is MetricName =>
  Object.hasOwn(METRICS, name);
const usualOf = (name: string) =>
  (isKnown(name) ? USUAL[name] : undefined) ?? UNKNOWN;
const isAverageOf = (name: string) =>
  isKnown(name) && Boolean(metricDefinition(name).isAverage);

/**
 * One day of a metric. Always the same for the same question.
 * @param about the market, and which part of its business
 * @param size how many times as much as one seller. Averages stay what they are
 */
export function onDay(
  name: string,
  about: string,
  day: string,
  size = 1,
): number {
  const usual = usualOf(name);
  const isAverage = isAverageOf(name);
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
  return Math.round(level * size * (1 + wave + noise) * (isWeekend ? 0.7 : 1));
}

/** Many days as one number. */
export function together(
  name: string,
  days: readonly (number | null)[],
): number {
  const known = days.filter((one) => one !== null);
  const sum = known.reduce((total, one) => total + one, 0);
  return isAverageOf(name) && known.length ? toTenths(sum / known.length) : sum;
}

/** The part of a whole, or what a part has on average. */
export function partOf(name: string, whole: number, share: number): number {
  return isAverageOf(name)
    ? toTenths(whole * (0.92 + share / 4))
    : Math.round(whole * share);
}

const toTenths = (value: number) => Math.round(value * 10) / 10;
