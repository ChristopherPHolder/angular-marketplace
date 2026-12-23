import type { Booking } from '@marketplace/entities/booking/model';

/** What two people look at together, at the start and at the end. */
export const HANDOVER_POINTS = [
  'Outside',
  'Inside',
  'Moving parts',
  'What comes with it',
  'Clean',
] as const;

export type HandoverPoint = (typeof HANDOVER_POINTS)[number];

/** Something that isn't as it should be. */
export interface HandoverMark {
  readonly point: HandoverPoint;
  readonly note: string;
}

export interface HandoverCheck {
  /** When it was signed. */
  readonly at: string;
  readonly marks: readonly HandoverMark[];
  readonly pictures: number;
}

export interface Handover {
  readonly pickUp?: HandoverCheck;
  readonly giveBack?: HandoverCheck;
}

export type HandoverMoment = keyof Handover;

/** What to do next. */
export function nextMoment({
  pickUp,
  giveBack,
}: Handover): HandoverMoment | undefined {
  if (!pickUp) return 'pickUp';
  return giveBack ? undefined : 'giveBack';
}

export interface DepositPart {
  readonly reason: string;
  /** How often, such as days. */
  readonly count: number;
  readonly amount: number;
}

export interface DepositBack {
  readonly back: number;
  /** What the owner keeps, and why. */
  readonly kept: readonly DepositPart[];
}

/** In percent of the deposit, until a repair shows what it really costs. */
const KEPT_PER_MARK = 25;
const A_DAY = 86_400_000;

/**
 * What comes back of a deposit. A mark that was there at the start costs nothing.
 * Every new one holds back a quarter, and every day somebody is late costs as
 * much as a day before.
 */
export function depositBack(
  {
    startsAt,
    endsAt,
    total,
    deposit,
  }: Pick<Booking, 'startsAt' | 'endsAt' | 'total' | 'deposit'>,
  { pickUp, giveBack }: Required<Handover>,
): DepositBack {
  const held = deposit?.amount ?? 0;
  const known = pickUp.marks.map(({ point }) => point);
  const fresh = giveBack.marks.filter(({ point }) => !known.includes(point));
  const days = Math.max(
    1,
    Math.round((Date.parse(endsAt) - Date.parse(startsAt)) / A_DAY),
  );
  const late = Math.max(
    0,
    // Whoever comes back on the last day is in time.
    Math.floor((Date.parse(giveBack.at) - startOfDay(endsAt)) / A_DAY),
  );
  const kept = [
    {
      reason: 'New marks',
      count: fresh.length,
      amount: (held * KEPT_PER_MARK * fresh.length) / 100,
    },
    {
      reason: 'Days too late',
      count: late,
      amount: ((total?.amount ?? 0) / days) * late,
    },
  ]
    .filter(({ count }) => count > 0)
    .map((part) => ({ ...part, amount: Math.round(part.amount) }));
  const all = kept.reduce((sum, { amount }) => sum + amount, 0);
  return { back: Math.max(0, held - all), kept };
}

const startOfDay = (moment: string) => Date.parse(moment.slice(0, 10));
