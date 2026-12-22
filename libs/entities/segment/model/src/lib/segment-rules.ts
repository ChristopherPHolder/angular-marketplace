import type { Segment, SegmentCondition } from './segment';
import type { SegmentStatus } from './segment-options';

/** What to call one, in a list or a page title. */
export function segmentTitle(segment: Segment): string {
  return segment.name;
}

/** What may come after what. Whoever keeps it checks this again. */
const NEXT: Readonly<Record<SegmentStatus, readonly SegmentStatus[]>> = {
  draft: ['active', 'archived'],
  active: ['paused', 'archived'],
  paused: ['active', 'archived'],
  archived: [],
};

const OPEN: readonly SegmentStatus[] = ['draft', 'paused'];

export function nextSegmentStatuses({
  status,
}: Pick<Segment, 'status'>): readonly SegmentStatus[] {
  return NEXT[status];
}

/** Staying the same is always fine. */
export function canSegmentBecome(
  { status }: Pick<Segment, 'status'>,
  next: SegmentStatus,
): boolean {
  return status === next || NEXT[status].includes(next);
}

/** Whether somebody still has to do something, or something still happens by itself. */
export function isSegmentOpen({ status }: Pick<Segment, 'status'>): boolean {
  return OPEN.includes(status);
}

/** What we know about somebody, for deciding whether they belong to it. */
export interface SegmentFacts {
  readonly orders: number;
  /** In the money of the market. */
  readonly spent: number;
  /** Missing for whoever never ordered anything. */
  readonly daysSinceOrder?: number;
  readonly city: string;
  readonly role: string;
}

/** What a condition can ask about. The words are on the form that builds one. */
export const SEGMENT_FACTS: readonly {
  readonly value: keyof SegmentFacts;
  readonly label: string;
  readonly isNumber: boolean;
}[] = [
  { value: 'orders', label: 'Orders', isNumber: true },
  { value: 'spent', label: 'Spent so far', isNumber: true },
  {
    value: 'daysSinceOrder',
    label: 'Days since the last order',
    isNumber: true,
  },
  { value: 'city', label: 'City', isNumber: false },
  { value: 'role', label: 'Role', isNumber: false },
];

export const SEGMENT_COMPARISONS: readonly {
  readonly value: string;
  readonly label: string;
  readonly forNumbers: boolean;
}[] = [
  { value: 'at-least', label: 'At least', forNumbers: true },
  { value: 'at-most', label: 'At most', forNumbers: true },
  { value: 'is', label: 'Is', forNumbers: false },
  { value: 'is-not', label: 'Is not', forNumbers: false },
];

function meets(
  facts: SegmentFacts,
  { fact, compare, value }: SegmentCondition,
): boolean {
  const known = facts[fact as keyof SegmentFacts];
  if (known === undefined) return false;
  if (compare === 'at-least') return Number(known) >= Number(value);
  if (compare === 'at-most') return Number(known) <= Number(value);
  const isSame = String(known).toLowerCase() === value.trim().toLowerCase();
  return compare === 'is' ? isSame : compare === 'is-not' && !isSame;
}

/** Without a condition nobody belongs to it, so a new one never writes to everybody. */
export function isInSegment(
  { match, conditions }: Pick<Segment, 'match' | 'conditions'>,
  facts: SegmentFacts,
): boolean {
  if (!conditions.length) return false;
  return match === 'all'
    ? conditions.every((one) => meets(facts, one))
    : conditions.some((one) => meets(facts, one));
}

/** How many more people than a month ago, or fewer. */
export function segmentGrowth({
  size,
  sizeBefore = size,
}: Pick<Segment, 'size' | 'sizeBefore'>): number {
  return size - sizeBefore;
}

/** Why it can't be like this. */
export function segmentProblem({
  status,
  conditions,
}: Pick<Segment, 'status' | 'conditions'>): string | undefined {
  if (status === 'active' && !conditions.length)
    return 'Say who belongs to it first';
  for (const { fact, compare, value } of conditions) {
    const asked = SEGMENT_FACTS.find((one) => one.value === fact);
    const how = SEGMENT_COMPARISONS.find((one) => one.value === compare);
    if (!asked || !how || asked.isNumber !== how.forNumbers)
      return 'One of the conditions makes no sense';
    if (!value.trim() || (asked.isNumber && !Number.isFinite(Number(value))))
      return 'One of the conditions has no value';
  }
  return undefined;
}
