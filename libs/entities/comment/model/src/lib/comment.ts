import type { CommentStatus } from './comment-options';

/** One comment, whichever source it comes from. */
export interface Comment {
  /** With its source: `demo:12`. */
  readonly id: string;
  readonly status: CommentStatus;
  readonly text: string;
  readonly authorId: string;
  readonly authorName: string;
  readonly guideId: string;
  readonly guideName: string;
  readonly writtenAt: string;
}

/** What somebody fills in. Everything else is up to whoever keeps it. */
export type CommentDraft = Omit<
  Comment,
  'id' | 'authorName' | 'guideName' | 'writtenAt' | 'status'
> & {
  /** Without it, a new one starts as `published`. */
  readonly status?: CommentStatus;
};
