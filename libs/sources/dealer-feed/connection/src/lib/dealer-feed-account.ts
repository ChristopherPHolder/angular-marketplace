import { ApiError } from '@marketplace/core/api/util';
import type {
  DealerFeedRecords,
  DealerFeedResource,
} from './dealer-feed-records';
import { parseTable } from './table';

/** How to get there. Replaced in tests, and by a stand-in in the demo. */
export interface Reach {
  readonly fetch: typeof globalThis.fetch;
  readonly key: string;
  readonly wait: (milliseconds: number) => Promise<void>;
  readonly now: () => Date;
}

const ADDRESS = 'https://feed.invalid/export';
/** Trying more often only makes a busy system busier. */
const ATTEMPTS = 3;

interface NightlyFile {
  /** Changes with the file. */
  readonly tag: string;
  readonly rows: readonly unknown[];
}

/**
 * A table with semicolons, one file for each kind of thing. It changes once a night, so we
 * ask whether ours is still the newest and only read it again when it isn’t.
 */
export class DealerFeedAccount {
  private readonly files = new Map<string, NightlyFile>();

  constructor(
    private readonly market: string,
    private readonly reach: Reach,
  ) {}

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

  /** Waits when they ask for it, and tells what went wrong in our terms. */
  private async send(
    method: string,
    path: string,
    body?: unknown,
  ): Promise<Response> {
    for (let attempt = 1; ; attempt++) {
      const response = await this.ask(method, path, body);
      if (response.ok || response.status === 304) return response;

      if (response.status === 429 && attempt < ATTEMPTS) {
        await this.reach.wait(
          Number(response.headers.get('Retry-After') ?? 30) * 1000,
        );
        continue;
      }
      const answer = (await response.json().catch(() => ({}))) as {
        message?: string;
      };
      throw new ApiError(
        ourStatus(response.status),
        answer.message ?? 'The dealer feed refused, and didn’t say why',
      );
    }
  }

  private async ask(
    method: string,
    path: string,
    body?: unknown,
  ): Promise<Response> {
    const file = this.files.get(path);
    return this.reachOut(path, {
      method,
      headers: {
        Authorization: `Basic ${btoa(`${this.market}:${this.reach.key}`)}`,
        ...(file && { 'If-None-Match': file.tag }),
      },
      ...(body !== undefined && { body: JSON.stringify(body) }),
    });
  }

  private async reachOut(path: string, init: RequestInit): Promise<Response> {
    try {
      return await this.reach.fetch(ADDRESS + path, init);
    } catch {
      throw new ApiError(0, 'The dealer feed doesn’t answer');
    }
  }
}

/** A wrong key is our problem, and nothing a visitor could solve by signing in. */
function ourStatus(status: number): number {
  if (status === 401 || status === 403 || status >= 500) return 502;
  if (status === 429) return 503;
  return status === 400 ? 422 : status;
}
