import { ApiError } from '@marketplace/core/api/util';
import type {
  ShippingProviderInputs,
  ShippingProviderRecords,
  ShippingProviderResource,
} from './shipping-provider-records';

/** How to get there. Replaced in tests, and by a stand-in in the demo. */
export interface Reach {
  readonly fetch: typeof globalThis.fetch;
  readonly key: string;
  readonly wait: (milliseconds: number) => Promise<void>;
  readonly now: () => Date;
}

const ADDRESS = 'https://shipping.invalid/rest/2';
/** Trying more often only makes a busy system busier. */
const ATTEMPTS = 3;

/**
 * Counts pages from one and says in the headers how many there are. Weighs in grams.
 * Whoever asks too often is told the second it may go on.
 */
export class ShippingProviderAccount {
  constructor(
    private readonly market: string,
    private readonly reach: Reach,
  ) {}

  /** Everything of one kind, however many pages that takes. */
  async all<R extends ShippingProviderResource>(
    resource: R,
  ): Promise<readonly ShippingProviderRecords[R][]> {
    const found: ShippingProviderRecords[R][] = [];
    let page = 0;
    let pages = 1;
    while (page < pages) {
      const response = await this.send(
        'GET',
        `${this.path(resource)}?page=${++page}&per_page=25`,
      );
      found.push(
        ...((await response.json()) as readonly ShippingProviderRecords[R][]),
      );
      pages = Number(response.headers.get('X-Total-Pages') ?? 1);
    }
    return found;
  }

  async one<R extends ShippingProviderResource>(
    resource: R,
    id: string,
  ): Promise<ShippingProviderRecords[R] | undefined> {
    try {
      return await this.read<R>(
        await this.send('GET', this.path(resource, id)),
      );
    } catch (error) {
      if (error instanceof ApiError && error.isMissing) return undefined;
      throw error;
    }
  }

  async create<R extends keyof ShippingProviderInputs>(
    resource: R,
    input: ShippingProviderInputs[R],
  ): Promise<ShippingProviderRecords[R]> {
    return this.read<R>(await this.send('POST', this.path(resource), input));
  }

  async change<R extends keyof ShippingProviderInputs>(
    resource: R,
    id: string,
    input: ShippingProviderInputs[R],
  ): Promise<ShippingProviderRecords[R]> {
    return this.read<R>(await this.send('PUT', this.path(resource, id), input));
  }

  private path(resource: ShippingProviderResource, id?: string): string {
    return `/${this.market}/${resource}${id ? `/${encodeURIComponent(id)}` : ''}`;
  }

  private async read<R extends ShippingProviderResource>(
    response: Response,
  ): Promise<ShippingProviderRecords[R]> {
    const answer = (await response.json()) as ShippingProviderRecords[R];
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
          Math.max(
            0,
            Number(response.headers.get('X-RateLimit-Reset')) * 1000 -
              this.reach.now().getTime(),
          ),
        );
        continue;
      }
      const answer = (await response.json().catch(() => ({}))) as {
        Code?: string;
        Detail?: string;
      };
      throw new ApiError(
        ourStatus(response.status),
        answer.Detail ?? 'The shipping provider refused, and didn’t say why',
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
        'X-Api-Key': this.reach.key,
        ...(body !== undefined && { 'Content-Type': 'application/json' }),
      },
      ...(body !== undefined && { body: JSON.stringify(body) }),
    });
  }

  private async reachOut(path: string, init: RequestInit): Promise<Response> {
    try {
      return await this.reach.fetch(ADDRESS + path, init);
    } catch {
      throw new ApiError(0, 'The shipping provider doesn’t answer');
    }
  }
}

/** A wrong key is our problem, and nothing a visitor could solve by signing in. */
function ourStatus(status: number): number {
  if (status === 401 || status === 403 || status >= 500) return 502;
  if (status === 429) return 503;
  return status === 400 ? 422 : status;
}
