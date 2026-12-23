import type { Picture } from '@marketplace/core/media/util';
import { HANDOVER_POINTS } from './handover-points';

/** `none` is for a sofa without keys. */
export type PointResult = 'fine' | 'wrong' | 'none';

export interface HandoverReading {
  readonly label: string;
  readonly value: string;
}

export interface HandoverDamage {
  readonly words: string;
  readonly pictures: readonly Picture[];
}

/** What two people found out together. */
export interface HandoverRecord {
  readonly results: Readonly<Record<string, PointResult>>;
  readonly readings: readonly HandoverReading[];
  readonly damage: readonly HandoverDamage[];
  /** Pictures of the signatures, as addresses. */
  readonly sellerSigned: string;
  readonly buyerSigned: string;
}

export const EMPTY_HANDOVER: HandoverRecord = {
  results: {},
  readings: [],
  damage: [],
  sellerSigned: '',
  buyerSigned: '',
};

export type HandoverRecords = Readonly<Record<string, HandoverRecord>>;

/** What this browser kept by order, maybe written by an older version. */
export function readHandoverRecords(stored: unknown): HandoverRecords {
  if (typeof stored !== 'object' || stored === null) return {};
  return Object.fromEntries(
    Object.entries(stored).map(([orderId, record]) => [
      orderId,
      { ...EMPTY_HANDOVER, ...record },
    ]),
  );
}

export interface HandoverProgress {
  readonly checked: number;
  readonly count: number;
  /** Labels of what isn't the way it should be. */
  readonly wrong: readonly string[];
}

export function handoverProgress({
  results,
}: Pick<HandoverRecord, 'results'>): HandoverProgress {
  const points = HANDOVER_POINTS.flatMap((group) => group.points);
  return {
    checked: points.filter(({ id }) => results[id]).length,
    count: points.length,
    wrong: points
      .filter(({ id }) => results[id] === 'wrong')
      .map(({ label }) => label),
  };
}

/** What is left to do before it is theirs, the first thing first. */
export function missingForHandover(record: HandoverRecord): string | undefined {
  const { checked, count, wrong } = handoverProgress(record);
  if (checked < count) return 'Look at every point first';
  if (wrong.length && !record.damage.length) {
    return 'Write down what isn’t the way it should be';
  }
  if (!record.sellerSigned) return 'The seller still has to sign';
  if (!record.buyerSigned) return 'You still have to sign';
  return undefined;
}
