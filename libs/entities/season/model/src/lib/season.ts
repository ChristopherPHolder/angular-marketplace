import type { SeasonStatus } from './season-options';

/** One season ticket, whichever source it comes from. */
export interface Season {
  /** With its source: `demo:12`. */
  readonly id: string;
  readonly status: SeasonStatus;
  readonly name: string;
  readonly venueId: string;
  readonly venueName: string;
  readonly description?: string;
  readonly eventIds: readonly string[];
  /** From 0 to 100. */
  readonly discount: number;
  readonly atMost?: number;
  readonly sold: number;
  readonly startsAt: string;
  readonly endsAt: string;
  readonly keepSeatUntil?: string;
}

/** What somebody fills in. Everything else is up to whoever keeps it. */
export type SeasonDraft = Omit<
  Season,
  'id' | 'venueName' | 'sold' | 'status'
> & {
  /** Without it, a new one starts as `draft`. */
  readonly status?: SeasonStatus;
};
