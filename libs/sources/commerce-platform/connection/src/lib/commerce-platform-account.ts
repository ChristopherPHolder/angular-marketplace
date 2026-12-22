import { ApiError } from '@marketplace/core/api/util';
import type {
  CommercePlatformInputs,
  CommercePlatformRecords,
  CommercePlatformResource,
} from './commerce-platform-records';

/** How to get there. Replaced in tests, and by a stand-in in the demo. */
export interface Reach {
  readonly fetch: typeof globalThis.fetch;
  readonly key: string;
  readonly wait: (milliseconds: number) => Promise<void>;
  readonly now: () => Date;
}

const ADDRESS = 'https://shop.invalid/api/v3';
/** Trying more often only makes a busy system busier. */
const ATTEMPTS = 3;

/**
 * Hands out fifty at a time and says where to go on. Everything is wrapped in
 * `data`, and it counts how often we ask.
 */
export class CommercePlatformAccount {
  constructor(
    private readonly market: string,
    private readonly reach: Reach,
  ) {}

  /** Everything of one kind, however many pages that takes. */
  async all<R extends CommercePlatformResource>(
    resource: R,
  ): Promise<readonly CommercePlatformRecords[R][]> {
    const found: CommercePlatformRecords[R][] = [];
    let cursor: string | null = '';
    while (cursor !== null) {
      const response = await this.send(
        'GET',
        `${this.path(resource)}?limit=50&cursor=${cursor}`,
      );
      const answer = (await response.json()) as {
        data: readonly CommercePlatformRecords[R][];
        page_info: { next_cursor: string | null };
      };
      found.push(...answer.data);
      cursor = answer.page_info.next_cursor;
    }
    return found;
  }

  async one<R extends CommercePlatformResource>(
    resource: R,
    id: string,
  ): Promise<CommercePlatformRecords[R] | undefined> {
    try {
      return await this.read<R>(
        await this.send('GET', this.path(resource, id)),
      );
    } catch (error) {
      if (error instanceof ApiError && error.isMissing) return undefined;
      throw error;
    }
  }

  async create<R extends keyof CommercePlatformInputs>(
    resource: R,
    input: CommercePlatformInputs[R],
  ): Promise<CommercePlatformRecords[R]> {
    return this.read<R>(
      await this.send('POST', this.path(resource), { data: input }),
    );
  }

  async change<R extends keyof CommercePlatformInputs>(
    resource: R,
    id: string,
    input: CommercePlatformInputs[R],
  ): Promise<CommercePlatformRecords[R]> {
    return this.read<R>(
      await this.send('PUT', this.path(resource, id), { data: input }),
    );
  }

  async remove(
    resource: keyof CommercePlatformInputs,
    id: string,
  ): Promise<void> {
    await this.send('DELETE', this.path(resource, id));
  }

  private path(resource: CommercePlatformResource, id?: string): string {
    return `/${this.market}/${resource}${id ? `/${encodeURIComponent(id)}` : ''}`;
  }

  private async read<R extends CommercePlatformResource>(
    response: Response,
  ): Promise<CommercePlatformRecords[R]> {
    const answer = (await response.json()) as {
      data: CommercePlatformRecords[R];
    };
    return answer.data;
  }

  /** Waits when they ask for it, and tells what went wrong in our terms. */
  private async send(
    method: string,
    path: string,
    body?: unknown,
  ): Promise<Response> {
    for (let attempt = 1; ; attempt++) {
      const response = await this.ask(method, path, body);
      if (response.ok) return response;

      if (response.status === 429 && attempt < ATTEMPTS) {
        await this.reach.wait(
          Number(response.headers.get('Retry-After') ?? 1) * 1000,
        );
        continue;
      }
      const answer = (await response.json().catch(() => ({}))) as {
        errors?: readonly { message: string }[];
      };
      throw new ApiError(
        ourStatus(response.status),
        answer.errors?.[0]?.message ??
          'The shop system refused, and didn’t say why',
      );
    }
  }

  private async ask(
    method: string,
    path: string,
    body?: unknown,
  ): Promise<Response> {
    return this.reachOut(path, {
      method,
      headers: {
        'X-Shop-Token': this.reach.key,
        ...(body !== undefined && { 'Content-Type': 'application/json' }),
      },
      ...(body !== undefined && { body: JSON.stringify(body) }),
    });
  }

  private async reachOut(path: string, init: RequestInit): Promise<Response> {
    try {
      return await this.reach.fetch(ADDRESS + path, init);
    } catch {
      throw new ApiError(0, 'The shop system doesn’t answer');
    }
  }
}

/** A wrong key is our problem, and nothing a visitor could solve by signing in. */
function ourStatus(status: number): number {
  if (status === 401 || status === 403 || status >= 500) return 502;
  if (status === 429) return 503;
  return status === 400 ? 422 : status;
}
