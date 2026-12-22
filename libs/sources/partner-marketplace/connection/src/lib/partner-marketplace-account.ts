import { ApiError } from '@marketplace/core/api/util';
import type {
  PartnerMarketplaceInputs,
  PartnerMarketplaceRecords,
  PartnerMarketplaceResource,
} from './partner-marketplace-records';

/** How to get there. Replaced in tests, and by a stand-in in the demo. */
export interface Reach {
  readonly fetch: typeof globalThis.fetch;
  readonly key: string;
  readonly wait: (milliseconds: number) => Promise<void>;
  readonly now: () => Date;
}

const ADDRESS = 'https://partner.invalid/v2';
/** Trying more often only makes a busy system busier. */
const ATTEMPTS = 3;

/**
 * Our key only buys a token, and a token is good for an hour. When one runs out in the
 * middle of something, a new one is fetched and nobody notices.
 */
export class PartnerMarketplaceAccount {
  private token?: Promise<string>;

  constructor(
    private readonly market: string,
    private readonly reach: Reach,
  ) {}

  /** Everything of one kind, however many pages that takes. */
  async all<R extends PartnerMarketplaceResource>(
    resource: R,
  ): Promise<readonly PartnerMarketplaceRecords[R][]> {
    const found: PartnerMarketplaceRecords[R][] = [];
    let total = Infinity;
    while (found.length < total) {
      const response = await this.send(
        'GET',
        `${this.path(resource)}?limit=60&offset=${found.length}`,
      );
      const answer = (await response.json()) as {
        results: readonly PartnerMarketplaceRecords[R][];
        total: number;
      };
      found.push(...answer.results);
      // An empty page is the end, whatever the total says.
      total = answer.results.length ? answer.total : 0;
    }
    return found;
  }

  async one<R extends PartnerMarketplaceResource>(
    resource: R,
    id: string,
  ): Promise<PartnerMarketplaceRecords[R] | undefined> {
    try {
      return await this.read<R>(
        await this.send('GET', this.path(resource, id)),
      );
    } catch (error) {
      if (error instanceof ApiError && error.isMissing) return undefined;
      throw error;
    }
  }

  async create<R extends keyof PartnerMarketplaceInputs>(
    resource: R,
    input: PartnerMarketplaceInputs[R],
  ): Promise<PartnerMarketplaceRecords[R]> {
    return this.read<R>(await this.send('POST', this.path(resource), input));
  }

  async change<R extends keyof PartnerMarketplaceInputs>(
    resource: R,
    id: string,
    input: PartnerMarketplaceInputs[R],
  ): Promise<PartnerMarketplaceRecords[R]> {
    return this.read<R>(await this.send('PUT', this.path(resource, id), input));
  }

  /** Several requests at once share one token. */
  private signIn(): Promise<string> {
    this.token ??= this.requestToken().catch((error: unknown) => {
      this.token = undefined;
      throw error;
    });
    return this.token;
  }

  private async requestToken(): Promise<string> {
    const response = await this.reachOut('/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        clientId: this.market,
        clientSecret: this.reach.key,
      }),
    });
    if (!response.ok)
      throw new ApiError(502, 'The partner marketplace doesn’t know our key');
    const { accessToken } = (await response.json()) as { accessToken: string };
    return accessToken;
  }

  private path(resource: PartnerMarketplaceResource, id?: string): string {
    return `/${this.market}/${resource}${id ? `/${encodeURIComponent(id)}` : ''}`;
  }

  private async read<R extends PartnerMarketplaceResource>(
    response: Response,
  ): Promise<PartnerMarketplaceRecords[R]> {
    const answer = (await response.json()) as PartnerMarketplaceRecords[R];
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
      if (response.status === 401 && attempt < ATTEMPTS) {
        this.token = undefined;
        continue;
      }
      if (response.status === 429 && attempt < ATTEMPTS) {
        await this.reach.wait(
          Number(response.headers.get('Retry-After') ?? 1) * 1000,
        );
        continue;
      }
      const answer = (await response.json().catch(() => ({}))) as {
        error?: string;
        errorDescription?: string;
      };
      throw new ApiError(
        ourStatus(response.status),
        answer.errorDescription ??
          'The partner marketplace refused, and didn’t say why',
      );
    }
  }

  private async ask(
    method: string,
    path: string,
    body?: unknown,
  ): Promise<Response> {
    const token = await this.signIn();
    return this.reachOut(path, {
      method,
      headers: {
        Authorization: `Bearer ${token}`,
        ...(body !== undefined && { 'Content-Type': 'application/json' }),
      },
      ...(body !== undefined && { body: JSON.stringify(body) }),
    });
  }

  private async reachOut(path: string, init: RequestInit): Promise<Response> {
    try {
      return await this.reach.fetch(ADDRESS + path, init);
    } catch {
      throw new ApiError(0, 'The partner marketplace doesn’t answer');
    }
  }
}

/** A wrong key is our problem, and nothing a visitor could solve by signing in. */
function ourStatus(status: number): number {
  if (status === 401 || status === 403 || status >= 500) return 502;
  if (status === 429) return 503;
  return status === 400 ? 422 : status;
}
