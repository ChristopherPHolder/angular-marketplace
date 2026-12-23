import type { ShiftStatus, ShiftTeam } from './shift-options';

/** One shift, whichever source it comes from. */
export interface Shift {
  /** With its source: `demo:12`. */
  readonly id: string;
  readonly status: ShiftStatus;
  readonly work: string;
  readonly team: ShiftTeam;
  readonly userId?: string;
  readonly userName?: string;
  readonly storeId?: string;
  readonly storeName?: string;
  readonly startsAt: string;
  readonly endsAt: string;
  /** In minutes. */
  readonly breakMinutes: number;
  readonly note?: string;
}

/** What somebody fills in. Everything else is up to whoever keeps it. */
export type ShiftDraft = Omit<
  Shift,
  'id' | 'userName' | 'storeName' | 'status'
> & {
  /** Without it, a new one starts as `open`. */
  readonly status?: ShiftStatus;
};
