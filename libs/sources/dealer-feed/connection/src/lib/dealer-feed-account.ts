import {
  ProviderAccount,
  ProviderRequest,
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

  protected headersOf({ path }: ProviderRequest) {
    const file = this.files.get(path);
    return {
      Authorization: `Basic ${btoa(`${this.market}:${this.reach.key}`)}`,
      ...(file && { 'If-None-Match': file.tag }),
    };
  }

  protected reasonIn({ message }: { message?: string }) {
    return message;
  }

  protected override isFine(response: Response): boolean {
    return response.ok || response.status === 304;
  }

  protected override pauseIn(response: Response): number {
    return secondsIn(response, 30);
  }

  /** Everything of one kind, however many pages that takes. */
  async all<R extends DealerFeedResource>(
    resource: R,
  ): Promise<readonly DealerFeedRecords[R][]> {
    const path = this.path(resource);
    const response = await this.send('GET', path);
    const known = this.files.get(path);
    if (known && response.status === 304)
      return known.rows as readonly DealerFeedRecords[R][];
    const rows = parseTable(await response.text());
    this.files.set(path, { tag: response.headers.get('ETag') ?? '', rows });
    return rows as unknown as readonly DealerFeedRecords[R][];
  }

  async one<R extends DealerFeedResource>(
    resource: R,
    id: string,
  ): Promise<DealerFeedRecords[R] | undefined> {
    return (await this.all(resource)).find((row) => row.id === id);
  }

  private path(resource: DealerFeedResource): string {
    return `/${this.market}/${resource}.csv`;
  }
}
