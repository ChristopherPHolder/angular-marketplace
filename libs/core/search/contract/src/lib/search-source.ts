import type { Effect } from 'effect';
import type { SourceError } from '@marketplace/core/sources/util';
import { SearchQuery, SearchResult } from '@marketplace/core/search/util';

export interface SearchRequest extends SearchQuery {
  readonly market: string;
  readonly pageSize: number;
  /** The attributes to count the options of. */
  readonly facets: readonly string[];
}

export interface SuggestionRequest {
  readonly market: string;
  /** What was typed so far. */
  readonly text: string;
  readonly limit: number;
}

/**
 * The one index every other source feeds. It answers with ids, best match
 * first; the details come from the source each listing belongs to.
 */
export interface SearchSource {
  search(
    request: SearchRequest,
  ): Effect.Effect<SearchResult<string>, SourceError>;
  /** Whole searches that start like this, the most popular first. */
  suggest(
    request: SuggestionRequest,
  ): Effect.Effect<readonly string[], SourceError>;
}
