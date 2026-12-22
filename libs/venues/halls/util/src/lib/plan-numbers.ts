import {
  HallPart,
  HallPlan,
  SeatMark,
  capacityIn,
  placesIn,
} from '@marketplace/toolkit/hall-plan';

export interface PlanNumbers {
  readonly capacity: number;
  readonly seated: number;
  readonly standing: number;
  readonly marks: Readonly<Record<SeatMark, number>>;
  /** Places for wheelchairs of every hundred, which many cities have a rule for. */
  readonly wheelchairShare: number;
}

/** What a hall comes to, for whoever has to answer for it. */
export function numbersOf({ parts }: Pick<HallPlan, 'parts'>): PlanNumbers {
  const marks = { blocked: 0, wheelchair: 0, companion: 0, 'limited-view': 0 };
  for (const { mark } of parts.flatMap((part) => placesIn(part))) {
    if (mark) marks[mark]++;
  }
  const sum = (some: readonly HallPart[]) =>
    some.reduce((total, part) => total + capacityIn(part), 0);
  const standing = sum(parts.filter(({ kind }) => kind === 'standing'));
  const capacity = sum(parts);
  return {
    capacity,
    standing,
    seated: capacity - standing,
    marks,
    wheelchairShare: capacity ? (marks.wheelchair / capacity) * 100 : 0,
  };
}
