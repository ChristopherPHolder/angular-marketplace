/** What comes first in a search, and what words mean here. */
export interface SearchTuning {
  /**
   * How much a reason counts, by its name: 0 for not at all, 1 for as usual.
   * `sponsored` puts what a seller pays for first, `newListings` what is new.
   */
  readonly ranking?: Readonly<Record<string, number>>;
  /** Whether people also find what is sold, marked as such. */
  readonly findsSold?: boolean;
  readonly synonyms?: readonly Synonyms[];
  readonly pinned?: readonly PinnedResults[];
}

export interface Synonyms {
  /** Whoever looks for one of them finds all. */
  readonly words: readonly string[];
  /** Only these words find the others: “trainers” finds sneakers, but not the other way. */
  readonly from?: readonly string[];
}

/** What a market wants people to see when they look for something. */
export interface PinnedResults {
  readonly words: string;
  /** The ids of listings, first to last. */
  readonly first: readonly string[];
  readonly hidden?: readonly string[];
}
