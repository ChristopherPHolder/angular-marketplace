import { ApiError } from '@marketplace/core/api/util';
import type {
  FinanceProviderInputs,
  FinanceProviderRecords,
  FinanceProviderResource,
} from './finance-provider-records';
import { signatureOf } from './signature';

/** How to get there. Replaced in tests, and by a stand-in in the demo. */
export interface Reach {
  readonly fetch: typeof globalThis.fetch;
  readonly key: string;
  readonly wait: (milliseconds: number) => Promise<void>;
  readonly now: () => Date;
}

const ADDRESS = 'https://finance.invalid/partner/v1';
/** Trying more often only makes a busy system busier. */
const ATTEMPTS = 3;

/**
 * Never sees our key: every request is signed with it instead, so nobody on the way can
 * change one. Dates have no time, and 4.5 percent is 0.045.
 */
export class FinanceProviderAccount {
  constructor(
    private readonly market: string,
    private readonly reach: Reach,
  ) {}

  /** Everything of one kind, however many pages that takes. */
  async all<R extends FinanceProviderResource>(
    resource: R,
  ): Promise<readonly FinanceProviderRecords[R][]> {
    const found: FinanceProviderRecords[R][] = [];
    let token: string | undefined = '';
    while (token !== undefined) {
      const response = await this.send(
        'GET',
        `${this.path(resource)}?pageToken=${token}`,
      );
      const answer = (await response.json()) as {
        items: readonly FinanceProviderRecords[R][];
        nextPageToken?: string;
      };
      found.push(...answer.items);
      token = answer.nextPageToken;
    }
    return found;
  }

  async one<R extends FinanceProviderResource>(
    resource: R,
    id: string,
  ): Promise<FinanceProviderRecords[R] | undefined> {
    try {
      return await this.read<R>(
        await this.send('GET', this.path(resource, id)),
      );
    } catch (error) {
      if (error instanceof ApiError && error.isMissing) return undefined;
      throw error;
    }
  }

  async create<R extends keyof FinanceProviderInputs>(
    resource: R,
    input: FinanceProviderInputs[R],
  ): Promise<FinanceProviderRecords[R]> {
    return this.read<R>(await this.send('POST', this.path(resource), input));
  }

  async change<R extends keyof FinanceProviderInputs>(
    resource: R,
    id: string,
    input: FinanceProviderInputs[R],
  ): Promise<FinanceProviderRecords[R]> {
    return this.read<R>(await this.send('PUT', this.path(resource, id), input));
  }

  private path(resource: FinanceProviderResource, id?: string): string {
    return `/${this.market}/${resource}${id ? `/${encodeURIComponent(id)}` : ''}`;
  }

  private async read<R extends FinanceProviderResource>(
    response: Response,
  ): Promise<FinanceProviderRecords[R]> {
    const answer = (await response.json()) as FinanceProviderRecords[R];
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
          Number(response.headers.get('Retry-After') ?? 2) * 1000,
        );
        continue;
      }
      const answer = (await response.json().catch(() => ({}))) as {
        title?: string;
        detail?: string;
      };
      throw new ApiError(
        ourStatus(response.status),
        answer.detail ??
          answer.title ??
          'The finance provider refused, and didn’t say why',
      );
    }
  }

  private async ask(
    method: string,
    path: string,
    body?: unknown,
  ): Promise<Response> {
    const signature = await signatureOf(this.reach.key, `${method} ${path}`);
    return this.reachOut(path, {
      method,
      headers: {
        'X-Partner': this.market,
        'X-Signature': signature,
        ...(body !== undefined && { 'Content-Type': 'application/json' }),
      },
      ...(body !== undefined && { body: JSON.stringify(body) }),
    });
  }

  private async reachOut(path: string, init: RequestInit): Promise<Response> {
    try {
      return await this.reach.fetch(ADDRESS + path, init);
    } catch {
      throw new ApiError(0, 'The finance provider doesn’t answer');
    }
  }
}

/** A wrong key is our problem, and nothing a visitor could solve by signing in. */
function ourStatus(status: number): number {
  if (status === 401 || status === 403 || status >= 500) return 502;
  if (status === 429) return 503;
  return status === 400 ? 422 : status;
}
