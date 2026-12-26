import type { Picture } from '@marketplace/core/media/util';
import type { ReviewStatus } from './review-options';

/** One review, whichever source it comes from. */
export interface Review {
  /** With its source: `demo:12`. */
  readonly id: string;
  readonly status: ReviewStatus;
  readonly rating: number;
  readonly title: string;
  readonly text: string;
  readonly authorId: string;
  readonly authorName: string;
  readonly listingId: string;
  readonly listingName: string;
  readonly sellerId: string;
  readonly sellerName: string;
  readonly pictures: readonly Picture[];
  readonly verified: boolean;
  readonly helpful: number;
  readonly answer?: string;
  readonly writtenAt: string;
}

/** What somebody fills in. Everything else is up to whoever keeps it. */
export type ReviewDraft = Omit<
  Review,
  | 'id'
  | 'authorName'
  | 'listingName'
  | 'sellerName'
  | 'verified'
  | 'helpful'
  | 'writtenAt'
  | 'status'
> & {
  /** Without it, a new one starts as `pending`. */
  readonly status?: ReviewStatus;
  /** Only our server says these two. */
  readonly verified?: boolean;
  readonly helpful?: number;
};
