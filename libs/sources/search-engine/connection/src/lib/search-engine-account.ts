import { ApiError } from '@marketplace/core/api/util';
import { ProviderAccount } from '@marketplace/core/sources/util';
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

  protected headersOf() {
    return { 'X-Search-Key': this.reach.key };
  }

  protected reasonIn({ message }: { message?: string }) {
    return message;
  }

  protected override pauseIn(_response: Response, attempt: number): number {
    return 1000 * attempt;
  }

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
      await this.ask('POST', `${next}/move`, { to: this.market }),
    );
  }

  private index(ending = ''): string {
    return `/indexes/${encodeURIComponent(this.market + ending)}`;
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

  private async ask<T>(
    method: string,
    path: string,
    body?: unknown,
  ): Promise<T> {
    return (await (await this.send(method, path, body)).json()) as T;
  }
}
