import { ApiError } from '@marketplace/core/api/util';
import type {
  ReviewProviderInputs,
  ReviewProviderRecords,
  ReviewProviderResource,
} from './review-provider-records';

/** How to get there. Replaced in tests, and by a stand-in in the demo. */
export interface Reach {
  readonly fetch: typeof globalThis.fetch;
  readonly key: string;
  readonly wait: (milliseconds: number) => Promise<void>;
  readonly now: () => Date;
}

const ADDRESS = 'https://reviews.invalid/api';
/** Trying more often only makes a busy system busier. */
const ATTEMPTS = 3;

/**
 * Gives points out of ten where we give up to five stars, and says with every page how
 * many there are.
 */
export class ReviewProviderAccount {
  constructor(
    private readonly market: string,
    private readonly reach: Reach,
  ) {}

  /** Everything of one kind, however many pages that takes. */
  async all<R extends ReviewProviderResource>(
    resource: R,
  ): Promise<readonly ReviewProviderRecords[R][]> {
    const found: ReviewProviderRecords[R][] = [];
    let page = 0;
    let pages = 1;
    while (page < pages) {
      const response = await this.send(
        'GET',
        `${this.path(resource)}?page=${++page}`,
      );
      const answer = (await response.json()) as {
        results: readonly ReviewProviderRecords[R][];
        pages: number;
      };
      found.push(...answer.results);
      pages = answer.pages;
    }
    return found;
  }

  async one<R extends ReviewProviderResource>(
    resource: R,
    id: string,
  ): Promise<ReviewProviderRecords[R] | undefined> {
    try {
      return await this.read<R>(
        await this.send('GET', this.path(resource, id)),
      );
    } catch (error) {
      if (error instanceof ApiError && error.isMissing) return undefined;
      throw error;
    }
  }

  async create<R extends keyof ReviewProviderInputs>(
    resource: R,
    input: ReviewProviderInputs[R],
  ): Promise<ReviewProviderRecords[R]> {
    return this.read<R>(await this.send('POST', this.path(resource), input));
  }

  async change<R extends keyof ReviewProviderInputs>(
    resource: R,
    id: string,
    input: ReviewProviderInputs[R],
  ): Promise<ReviewProviderRecords[R]> {
    return this.read<R>(
      await this.send('PATCH', this.path(resource, id), input),
    );
  }

  async remove(
    resource: keyof ReviewProviderInputs,
    id: string,
  ): Promise<void> {
    await this.send('DELETE', this.path(resource, id));
  }

  private path(resource: ReviewProviderResource, id?: string): string {
    return `/${this.market}/${resource}${id ? `/${encodeURIComponent(id)}` : ''}`;
  }

  private async read<R extends ReviewProviderResource>(
    response: Response,
  ): Promise<ReviewProviderRecords[R]> {
    const answer = (await response.json()) as ReviewProviderRecords[R];
    return answer;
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
          Number(response.headers.get('Retry-After') ?? 5) * 1000,
        );
        continue;
      }
      const answer = (await response.json().catch(() => ({}))) as {
        message?: string;
      };
      throw new ApiError(
        ourStatus(response.status),
        answer.message ?? 'The review provider refused, and didn’t say why',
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
        Authorization: `Token ${this.reach.key}`,
        ...(body !== undefined && { 'Content-Type': 'application/json' }),
      },
      ...(body !== undefined && { body: JSON.stringify(body) }),
    });
  }

  private async reachOut(path: string, init: RequestInit): Promise<Response> {
    try {
      return await this.reach.fetch(ADDRESS + path, init);
    } catch {
      throw new ApiError(0, 'The review provider doesn’t answer');
    }
  }
}

/** A wrong key is our problem, and nothing a visitor could solve by signing in. */
function ourStatus(status: number): number {
  if (status === 401 || status === 403 || status >= 500) return 502;
  if (status === 429) return 503;
  return status === 400 ? 422 : status;
}
