import { Effect } from 'effect';
import {
  ProviderAccount,
  ProviderRequest,
  ProviderResponse,
  SourceError,
  secondsIn,
} from '@marketplace/core/sources/util';
import type {
  DealerFeedRecords,
  DealerFeedResource,
} from './dealer-feed-records';
import { parseTable } from './table';

interface NightlyFile {
  /** Changes with the file. */
  readonly tag: string;
  readonly rows: readonly unknown[];
}

/**
 * A table with semicolons, one file for each kind of thing. It changes once a night, so we
 * ask whether ours is still the newest and only read it again when it isn’t.
 */
export class DealerFeedAccount extends ProviderAccount {
  readonly provider = 'dealer feed';
  protected readonly address = 'https://feed.invalid/export';
  private readonly files = new Map<string, NightlyFile>();

  protected headersOf(key: string, { path }: ProviderRequest) {
    const file = this.files.get(path);
    return {
      Authorization: `Basic ${btoa(`${this.market}:${key}`)}`,
      ...(file && { 'If-None-Match': file.tag }),
    };
  }

  protected reasonIn({ message }: { message?: string }) {
    return message;
  }

  protected override isFine(response: ProviderResponse): boolean {
    return super.isFine(response) || response.status === 304;
  }

  protected override pauseIn(response: ProviderResponse): number {
    return secondsIn(response, 30);
  }

  /** Everything of one kind, however many pages that takes. */
  all<R extends DealerFeedResource>(
    resource: R,
  ): Effect.Effect<readonly DealerFeedRecords[R][], SourceError> {
    return this.newest(this.path(resource)) as Effect.Effect<
      readonly DealerFeedRecords[R][],
      SourceError
    >;
  }

  one<R extends DealerFeedResource>(
    resource: R,
    id: string,
  ): Effect.Effect<DealerFeedRecords[R] | undefined, SourceError> {
    return Effect.map(this.all(resource), (all) =>
      all.find((row) => row.id === id),
    );
  }

  private readonly newest = Effect.fnUntraced(function* (
    this: DealerFeedAccount,
    path: string,
  ): Effect.fn.Return<readonly unknown[], SourceError> {
    const response = yield* this.send('GET', path);
    const known = this.files.get(path);
    if (known && response.status === 304) return known.rows;
    const text = yield* this.textOf(response);
    const rows = parseTable(text);
    this.files.set(path, { tag: response.headers['etag'] ?? '', rows });
    return rows;
  });

  private path(resource: DealerFeedResource): string {
    return `/${this.market}/${resource}.csv`;
  }
}
