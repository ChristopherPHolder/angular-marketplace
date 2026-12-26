import { Effect } from 'effect';
import {
  Pause,
  ProviderAccount,
  ProviderResponse,
  SourceError,
  SourceUnavailable,
} from '@marketplace/core/sources/util';
import type { SearchAnswer, SearchQuestion } from './questions';
import type { SearchRecord } from './search-record';

/** They take no more at once. */
const MOST_RECORDS = 500;
/** In milliseconds, between two looks at work they didn't finish yet. */
const PATIENCE = 250;
const MOST_LOOKS = 40;

/**
 * Asks with `POST`, because questions are long. Whatever changes an index is only
 * promised at first: it gets a number, and we ask for that until it is done.
 */
export class SearchEngineAccount extends ProviderAccount {
  readonly provider = 'search engine';
  protected readonly address = 'https://search.invalid/1';

  protected headersOf(key: string) {
    return { 'X-Search-Key': key };
  }

  protected reasonIn({ message }: { message?: string }) {
    return message;
  }

  protected override pauseIn(
    _response: ProviderResponse,
    { attempt }: Pause,
  ): number {
    return 1000 * attempt;
  }

  search(question: SearchQuestion): Effect.Effect<SearchAnswer, SourceError> {
    return this.ask('POST', `${this.index()}/query`, question);
  }

  suggest(
    prefix: string,
    limit: number,
  ): Effect.Effect<readonly string[], SourceError> {
    return Effect.map(
      this.ask<{ readonly phrases: readonly string[] }>(
        'POST',
        `${this.index()}/suggest`,
        { prefix, limit },
      ),
      ({ phrases }) => phrases,
    );
  }

  /**
   * Fills a second index and swaps the two, so nobody searches in one that is half full.
   */
  readonly replaceAll = Effect.fnUntraced(function* (
    this: SearchEngineAccount,
    records: readonly SearchRecord[],
  ): Effect.fn.Return<void, SourceError> {
    const next = this.index('.next');
    yield* this.finish('DELETE', next);
    for (let start = 0; start < records.length; start += MOST_RECORDS) {
      yield* this.finish('POST', `${next}/batch`, {
        records: records.slice(start, start + MOST_RECORDS),
      });
    }
    yield* this.finish('POST', `${next}/move`, { to: this.market });
  });

  private index(ending = ''): string {
    return `/indexes/${encodeURIComponent(this.market + ending)}`;
  }

  /** Changes something, and waits until they really did it. */
  private readonly finish = Effect.fnUntraced(function* (
    this: SearchEngineAccount,
    method: 'POST' | 'DELETE',
    path: string,
    body?: unknown,
  ): Effect.fn.Return<void, SourceError> {
    const { task } = yield* this.ask<{ readonly task: number }>(
      method,
      path,
      body,
    );
    for (let look = 0; look < MOST_LOOKS; look++) {
      const { status } = yield* this.ask<{ status: 'waiting' | 'done' }>(
        'GET',
        `/tasks/${task}`,
      );
      if (status === 'done') return;
      yield* Effect.sleep(PATIENCE);
    }
    return yield* new SourceUnavailable({
      message: 'The search engine takes too long',
    });
  });
}
