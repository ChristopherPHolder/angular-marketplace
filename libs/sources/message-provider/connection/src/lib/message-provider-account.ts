import {
  ProviderAccount,
  ProviderRequest,
} from '@marketplace/core/sources/util';
import type { AcceptedMessage, OutgoingMessage, SentMessage } from './messages';

/**
 * Accepts a message right away and sends it later. The same `Idempotency-Key` is only
 * sent once, so it is safe to try again.
 */
export class MessageProviderAccount extends ProviderAccount {
  readonly provider = 'message provider';
  protected readonly address = 'https://messages.invalid/v2';
  private readonly messages = `/${encodeURIComponent(this.market)}/messages`;

  protected headersOf({ method, once }: ProviderRequest) {
    return {
      Authorization: `Bearer ${this.reach.key}`,
      ...(method === 'POST' && { 'Idempotency-Key': once }),
    };
  }

  protected reasonIn({ error }: { error?: { detail?: string } }) {
    return error?.detail;
  }

  /** They say at what second they listen again, not how long that is. */
  protected override pauseIn({ headers }: Response): number {
    const reset = Number(headers.get('X-RateLimit-Reset') ?? 0) * 1000;
    return Math.max(1000, reset - this.reach.now().getTime());
  }

  /** @param once the same for the same message, however often we try */
  async deliver(
    message: OutgoingMessage,
    once: string,
  ): Promise<AcceptedMessage> {
    const response = await this.send('POST', this.messages, { message }, once);
    return (await response.json()) as AcceptedMessage;
  }

  /** The newest first. */
  async sent(): Promise<readonly SentMessage[]> {
    const response = await this.send('GET', this.messages);
    return ((await response.json()) as { messages: readonly SentMessage[] })
      .messages;
  }
}
