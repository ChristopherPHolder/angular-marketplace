import type { SavedSearchStatus } from './saved-search-options';

/** What somebody looks for, and wants to look for again. */
export interface SavedSearch {
  /** With its source: `demo:12`. */
  readonly id: string;
  readonly status: SavedSearchStatus;
  readonly userId: string;
  /** What it is called in a list and in a message: `Oak table`. */
  readonly name: string;
  /** As it stands in the address, always in the same order: `f.price=..200&q=lamp`. */
  readonly query: string;
  readonly savedAt: string;
  /** When they last looked at what it finds. What came after that is new. */
  readonly seenAt: string;
}

/** What the page sends. Everything else is up to whoever keeps it. */
export type SavedSearchDraft = Omit<
  SavedSearch,
  'id' | 'savedAt' | 'seenAt' | 'status'
> & {
  readonly seenAt?: string;
  /** Without it, a new one starts as `watching`. */
  readonly status?: SavedSearchStatus;
};
