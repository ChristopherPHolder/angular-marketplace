import { ApiError } from '@marketplace/core/api/util';
import type {
  PaymentProviderInputs,
  PaymentProviderRecords,
  PaymentProviderResource,
} from './payment-provider-records';

/** How to get there. Replaced in tests, and by a stand-in in the demo. */
export interface Reach {
  readonly fetch: typeof globalThis.fetch;
  readonly key: string;
  readonly wait: (milliseconds: number) => Promise<void>;
  readonly now: () => Date;
}

const ADDRESS = 'https://payments.invalid/v1';
/** Trying more often only makes a busy system busier. */
const ATTEMPTS = 3;

/**
 * Continues after the last thing it sent, and counts amounts in cents and moments in
 * seconds. A request with a key it has seen before does nothing twice.
 */
export class PaymentProviderAccount {
  constructor(
    private readonly market: string,
    private readonly reach: Reach,
  ) {}

  /** Everything of one kind, however many pages that takes. */
  async all<R extends PaymentProviderResource>(
    resource: R,
  ): Promise<readonly PaymentProviderRecords[R][]> {
    const found: PaymentProviderRecords[R][] = [];
    let isMore = true;
    while (isMore) {
      const last = found.at(-1)?.id;
      const from = last ? `&starting_after=${last}` : '';
      const response = await this.send(
        'GET',
        `${this.path(resource)}?limit=100${from}`,
      );
      const answer = (await response.json()) as {
        data: readonly PaymentProviderRecords[R][];
        has_more: boolean;
      };
      found.push(...answer.data);
      isMore = answer.has_more;
    }
    return found;
  }

  async one<R extends PaymentProviderResource>(
    resource: R,
    id: string,
  ): Promise<PaymentProviderRecords[R] | undefined> {
    try {
      return await this.read<R>(
        await this.send('GET', this.path(resource, id)),
      );
    } catch (error) {
      if (error instanceof ApiError && error.isMissing) return undefined;
      throw error;
    }
  }

  async create<R extends keyof PaymentProviderInputs>(
    resource: R,
    input: PaymentProviderInputs[R],
  ): Promise<PaymentProviderRecords[R]> {
    return this.read<R>(await this.send('POST', this.path(resource), input));
  }

  async change<R extends keyof PaymentProviderInputs>(
    resource: R,
    id: string,
    input: PaymentProviderInputs[R],
  ): Promise<PaymentProviderRecords[R]> {
    return this.read<R>(
      await this.send('POST', this.path(resource, id), input),
    );
  }

  private path(resource: PaymentProviderResource, id?: string): string {
    return `/${this.market}/${resource}${id ? `/${encodeURIComponent(id)}` : ''}`;
  }

  private async read<R extends PaymentProviderResource>(
    response: Response,
  ): Promise<PaymentProviderRecords[R]> {
    const answer = (await response.json()) as PaymentProviderRecords[R];
    return answer;
  }

  /** Waits when they ask for it, and tells what went wrong in our terms. */
  private async send(
    method: string,
    path: string,
    body?: unknown,
  ): Promise<Response> {
    // The same for every attempt, so nobody pays twice.
    const once = crypto.randomUUID();
    for (let attempt = 1; ; attempt++) {
      const response = await this.ask(method, path, body, once);
      if (response.ok) return response;

      if (response.status === 429 && attempt < ATTEMPTS) {
        await this.reach.wait(
          Number(response.headers.get('Retry-After') ?? 1) * 1000,
        );
        continue;
      }
      const answer = (await response.json().catch(() => ({}))) as {
        error?: { message: string };
      };
      throw new ApiError(
        ourStatus(response.status),
        answer.error?.message ??
          'The payment provider refused, and didn’t say why',
      );
    }
  }

  private async ask(
    method: string,
    path: string,
    body: unknown,
    once: string,
  ): Promise<Response> {
    return this.reachOut(path, {
      method,
      headers: {
        Authorization: `Basic ${btoa(`${this.reach.key}:`)}`,
        ...(method !== 'GET' && { 'Idempotency-Key': once }),
        ...(body !== undefined && { 'Content-Type': 'application/json' }),
      },
      ...(body !== undefined && { body: JSON.stringify(body) }),
    });
  }

  private async reachOut(path: string, init: RequestInit): Promise<Response> {
    try {
      return await this.reach.fetch(ADDRESS + path, init);
    } catch {
      throw new ApiError(0, 'The payment provider doesn’t answer');
    }
  }
}

/** A wrong key is our problem, and nothing a visitor could solve by signing in. */
function ourStatus(status: number): number {
  if (status === 401 || status === 403 || status >= 500) return 502;
  if (status === 429) return 503;
  return status === 400 ? 422 : status;
}
