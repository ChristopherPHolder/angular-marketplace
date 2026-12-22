import type { SegmentMatch, SegmentStatus } from './segment-options';

export interface SegmentCondition {
  readonly fact: string;
  readonly compare: string;
  readonly value: string;
}

/** One segment, whichever source it comes from. */
export interface Segment {
  /** With its source: `demo:12`. */
  readonly id: string;
  readonly status: SegmentStatus;
  readonly name: string;
  readonly description?: string;
  readonly match: SegmentMatch;
  readonly conditions: readonly SegmentCondition[];
  readonly size: number;
  readonly sizeBefore?: number;
  readonly ownerId: string;
  readonly ownerName: string;
  readonly updatedAt: string;
}

/** What somebody fills in. Everything else is up to whoever keeps it. */
export type SegmentDraft = Omit<
  Segment,
  'id' | 'size' | 'sizeBefore' | 'ownerName' | 'updatedAt' | 'status'
> & {
  /** Without it, a new one starts as `draft`. */
  readonly status?: SegmentStatus;
};
