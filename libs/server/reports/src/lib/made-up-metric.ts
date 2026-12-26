import {
  METRICS,
  MetricName,
  metricDefinition,
} from '@marketplace/core/reporting/util';
import { madeUpNumber } from './made-up-number';

type Usual = readonly [min: number, max: number];

/**
 * What nobody writes down, on an ordinary day with a lot for sale. More people
 * look at something than put it in the bag.
 */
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
  shares: [3, 12],
  'widget-views': [900, 2600],
  'widget-clicks': [70, 210],
  'ad-spend': [10, 40],
  'cost-per-account': [2, 7],
  'click-rate': [2, 8],
  position: [4, 15],
  'price-index': [92, 108],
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
 * @param size how many times as much as usual. Averages stay what they are
 * @param share how much of that it is about
 */
export function onDay(
  name: string,
  about: string,
  day: string,
  { size = 1, share }: { readonly size?: number; readonly share?: number } = {},
): number {
  const usual = usualOf(name);
  const isAverage = isAverageOf(name);
  const key = `${name} ${about}`;
  // Where many look, many come by, so all of these are high or low together.
  const level = madeUpNumber(isAverage ? key : about, ...usual);
  const noise = madeUpNumber(`${key} ${day}`, -0.15, 0.15);
  // What was in place 5 is hardly ever in place 8 the day after.
  if (isAverage) {
    const usually = share === undefined ? level : level * usualIn(share);
    return toTenths(usually * (1 + noise / 5));
  }

  const date = new Date(day);
  const days = date.getTime() / 86_400_000;
  // Each goes up and down at its own time, or they would all tell one story.
  const start = madeUpNumber(`${key} start`, 0, 2 * Math.PI);
  const wave = 0.15 * Math.sin(days / 14 + start);
  const isWeekend = [0, 6].includes(date.getUTCDay());
  const exact =
    level * size * (share ?? 1) * (1 + wave + noise) * (isWeekend ? 0.7 : 1);
  // Half a visitor a day is one visitor every other day, not one every day.
  return Math.floor(exact + madeUpNumber(`${key} ${day} rest`, 0, 1));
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
    ? toTenths(whole * usualIn(share))
    : Math.round(whole * share);
}

/** A large part is a bit above the average, and a small one below. */
const usualIn = (share: number) => 0.92 + share / 4;

const toTenths = (value: number) => Math.round(value * 10) / 10;
