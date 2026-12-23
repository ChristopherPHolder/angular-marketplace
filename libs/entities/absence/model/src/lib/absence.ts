import type { AbsenceKind, AbsenceStatus } from './absence-options';

/** One absence, whichever source it comes from. */
export interface Absence {
  /** With its source: `demo:12`. */
  readonly id: string;
  readonly status: AbsenceStatus;
  readonly summary: string;
  readonly userId: string;
  readonly userName: string;
  readonly kind: AbsenceKind;
  readonly from: string;
  readonly until: string;
  readonly halfDay: boolean;
  readonly standInId?: string;
  readonly standInName?: string;
  readonly note?: string;
}

/** What somebody fills in. Everything else is up to whoever keeps it. */
export type AbsenceDraft = Omit<
  Absence,
  'id' | 'userName' | 'standInName' | 'status'
> & {
  /** Without it, a new one starts as `asked`. */
  readonly status?: AbsenceStatus;
};
