import type { Picture } from '@marketplace/core/media/util';
import type { LiveShowStatus } from './live-show-options';

/** One live show, whichever source it comes from. */
export interface LiveShow {
  /** With its source: `demo:12`. */
  readonly id: string;
  readonly status: LiveShowStatus;
  readonly title: string;
  readonly description?: string;
  readonly userId: string;
  readonly userName: string;
  readonly cover?: Picture;
  readonly startsAt: string;
  /** In minutes. */
  readonly minutes: number;
  readonly listingIds: readonly string[];
  readonly chat: boolean;
  readonly viewers: number;
}

/** What somebody fills in. Everything else is up to whoever keeps it. */
export type LiveShowDraft = Omit<
  LiveShow,
  'id' | 'userName' | 'viewers' | 'status'
> & {
  /** Without it, a new one starts as `scheduled`. */
  readonly status?: LiveShowStatus;
};
