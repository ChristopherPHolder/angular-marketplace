import { ApiError } from '@marketplace/core/api/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import type { SearchAnswer, SearchQuestion } from './questions';
import type { SearchRecord } from './search-record';

/** How to get there. Replaced in tests, and by a stand-in in the demo. */
export interface Reach {
  readonly fetch: typeof globalThis.fetch;
  readonly key: string;
  readonly wait: (milliseconds: number) => Promise<void>;
}

const ADDRESS = 'https://search.invalid/1';
/** Trying more often only makes a busy system busier. */
const ATTEMPTS = 3;
/** They take no more at once. */
const MOST_RECORDS = 500;
/** In milliseconds, between two looks at work they didn't finish yet. */
const PATIENCE = 250;
const MOST_LOOKS = 40;

/**
 * Asks with `POST`, because questions are long. Whatever changes an index is only
 * promised at first: it gets a number, and we ask for that until it is done.
 */
export class SearchEngineAccount {
  constructor(
    readonly market: MarketConfiguration,
    private readonly reach: Reach,
  ) {}

  search(question: SearchQuestion): Promise<SearchAnswer> {
    return this.ask('POST', `${this.index()}/query`, question);
  }

  async suggest(prefix: string, limit: number): Promise<readonly string[]> {
    const { phrases } = await this.ask<{ phrases: readonly string[] }>(
      'POST',
      `${this.index()}/suggest`,
      {
        prefix,
        limit,
      },
    );
    return phrases;
  }

  /**
   * Fills a second index and swaps the two, so nobody searches in one that is half full.
   */
  async replaceAll(records: readonly SearchRecord[]): Promise<void> {
    const next = this.index('.next');
    await this.finish(await this.ask('DELETE', next));
    for (let start = 0; start < records.length; start += MOST_RECORDS) {
      await this.finish(
        await this.ask('POST', `${next}/batch`, {
          records: records.slice(start, start + MOST_RECORDS),
        }),
      );
    }
    await this.finish(
      await this.ask('POST', `${next}/move`, { to: this.market.market }),
    );
  }

  private index(ending = ''): string {
    return `/indexes/${encodeURIComponent(this.market.market + ending)}`;
  }

  private async finish({ task }: { readonly task: number }): Promise<void> {
    for (let look = 0; look < MOST_LOOKS; look++) {
      const { status } = await this.ask<{ status: 'waiting' | 'done' }>(
        'GET',
        `/tasks/${task}`,
      );
      if (status === 'done') return;
      await this.reach.wait(PATIENCE);
    }
    throw new ApiError(504, 'The search engine takes too long');
  }

  /** Waits when they ask for it, and tells what went wrong in our terms. */
  private async ask<T>(
    method: string,
    path: string,
    body?: unknown,
  ): Promise<T> {
    for (let attempt = 1; ; attempt++) {
      const response = await this.reachOut(path, {
        method,
        headers: {
          'X-Search-Key': this.reach.key,
          ...(body !== undefined && { 'Content-Type': 'application/json' }),
        },
        ...(body !== undefined && { body: JSON.stringify(body) }),
      });
      if (response.ok) return (await response.json()) as T;

      if (response.status === 429 && attempt < ATTEMPTS) {
        await this.reach.wait(1000 * attempt);
        continue;
      }
      const { message } = (await response.json().catch(() => ({}))) as {
        message?: string;
      };
      throw new ApiError(
        ourStatus(response.status),
        message ?? 'The search engine refused, and didn’t say why',
      );
    }
  }

  private async reachOut(path: string, init: RequestInit): Promise<Response> {
    try {
      return await this.reach.fetch(ADDRESS + path, init);
    } catch {
      throw new ApiError(0, 'The search engine doesn’t answer');
    }
  }
}

/** A wrong key is our problem, and nothing a visitor could solve by signing in. */
function ourStatus(status: number): number {
  if (status === 401 || status === 403 || status >= 500) return 502;
  if (status === 429) return 503;
  return status === 400 ? 422 : status;
}
