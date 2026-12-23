import type { ReleaseKind, ReleaseStatus } from './release-options';

/** One release, whichever source it comes from. */
export interface Release {
  /** With its source: `demo:12`. */
  readonly id: string;
  readonly status: ReleaseStatus;
  readonly name: string;
  readonly kind: ReleaseKind;
  readonly ownerId: string;
  readonly ownerName: string;
  readonly notes?: string;
  readonly plannedAt: string;
  readonly changes: number;
  /** From 0 to 100. */
  readonly rolledOut: number;
}

/** What somebody fills in. Everything else is up to whoever keeps it. */
export type ReleaseDraft = Omit<Release, 'id' | 'ownerName' | 'status'> & {
  /** Without it, a new one starts as `planned`. */
  readonly status?: ReleaseStatus;
};
