/** What the search engine wants to know before it searches. */
export interface SearchQuestion {
  readonly query: string;
  /** One of each group has to be true: `[['frame:Steel', 'frame:Carbon'], ['sold:-true']]`. */
  readonly facetFilters: readonly (readonly string[])[];
  /** All of them have to be true: `['price>=100', 'price<=600']`. */
  readonly numericFilters: readonly string[];
  /** Such as `price:asc`. `null` is the best match. */
  readonly sort: string | null;
  /** The first page is 0. */
  readonly page: number;
  readonly hitsPerPage: number;
  /** What to count the words of. */
  readonly facets: readonly string[];
}

export interface SearchHit {
  readonly objectId: string;
}

export interface SearchAnswer {
  readonly hits: readonly SearchHit[];
  readonly nbHits: number;
  /** How many there are of each word: `{ frame: { Steel: 12 } }`. */
  readonly facets: Readonly<Record<string, Readonly<Record<string, number>>>>;
}
