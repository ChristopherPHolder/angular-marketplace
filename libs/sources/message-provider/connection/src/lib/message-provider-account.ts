import { ApiError } from '@marketplace/core/api/util';
import type { AcceptedMessage, OutgoingMessage, SentMessage } from './messages';

/** How to get there. Replaced in tests, and by a stand-in in the demo. */
export interface Reach {
  readonly fetch: typeof globalThis.fetch;
  readonly key: string;
  readonly wait: (milliseconds: number) => Promise<void>;
  readonly now: () => Date;
}

const ADDRESS = 'https://messages.invalid/v2';
/** Trying more often only makes a busy system busier. */
const ATTEMPTS = 3;

/**
 * Accepts a message right away and sends it later. The same `Idempotency-Key` is only
 * sent once, so it is safe to try again.
 */
export class MessageProviderAccount {
  constructor(
    private readonly market: string,
    private readonly reach: Reach,
  ) {}

  /** @param once the same for the same message, however often we try */
  async send(message: OutgoingMessage, once: string): Promise<AcceptedMessage> {
    const response = await this.ask('POST', { message }, once);
    return (await response.json()) as AcceptedMessage;
  }

  /** The newest first. */
  async sent(): Promise<readonly SentMessage[]> {
    const response = await this.ask('GET');
    return ((await response.json()) as { messages: readonly SentMessage[] })
      .messages;
  }

  /** Waits when they ask for it, and tells what went wrong in our terms. */
  private async ask(
    method: string,
    body?: object,
    once?: string,
  ): Promise<Response> {
    for (let attempt = 1; ; attempt++) {
      const response = await this.reachOut(
        `/${encodeURIComponent(this.market)}/messages`,
        {
          method,
          headers: {
            Authorization: `Bearer ${this.reach.key}`,
            ...(once && { 'Idempotency-Key': once }),
            ...(body && { 'Content-Type': 'application/json' }),
          },
          ...(body && { body: JSON.stringify(body) }),
        },
      );
      if (response.ok) return response;

      if (response.status === 429 && attempt < ATTEMPTS) {
        await this.reach.wait(this.untilReset(response));
        continue;
      }
      const { error } = (await response.json().catch(() => ({}))) as {
        error?: { detail?: string };
      };
      throw new ApiError(
        ourStatus(response.status),
        error?.detail ?? 'The message provider refused, and didn’t say why',
      );
    }
  }

  /** They say at what second they listen again, not how long that is. */
  private untilReset({ headers }: Response): number {
    const reset = Number(headers.get('X-RateLimit-Reset') ?? 0) * 1000;
    return Math.max(1000, reset - this.reach.now().getTime());
  }

  private async reachOut(path: string, init: RequestInit): Promise<Response> {
    try {
      return await this.reach.fetch(ADDRESS + path, init);
    } catch {
      throw new ApiError(0, 'The message provider doesn’t answer');
    }
  }
}

/** A wrong key is our problem, and nothing a visitor could solve by signing in. */
function ourStatus(status: number): number {
  if (status === 401 || status === 403 || status >= 500) return 502;
  if (status === 429) return 503;
  return status === 400 ? 422 : status;
}
