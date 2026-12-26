import { Effect } from 'effect';
import {
  Pause,
  ProviderAccount,
  ProviderRequest,
  ProviderResponse,
  SourceError,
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

  protected headersOf(key: string, { method, once }: ProviderRequest) {
    return {
      Authorization: `Bearer ${key}`,
      ...(method === 'POST' && { 'Idempotency-Key': once }),
    };
  }

  protected reasonIn({ error }: { error?: { detail?: string } }) {
    return error?.detail;
  }

  /** They say at what second they listen again, not how long that is. */
  protected override pauseIn(
    { headers }: ProviderResponse,
    { now }: Pause,
  ): number {
    const reset = Number(headers['x-ratelimit-reset'] ?? 0) * 1000;
    return Math.max(1000, reset - now);
  }

  /** @param once the same for the same message, however often we try */
  deliver(
    message: OutgoingMessage,
    once: string,
  ): Effect.Effect<AcceptedMessage, SourceError> {
    return this.ask('POST', this.messages, { message }, once);
  }

  /** The newest first. */
  sent(): Effect.Effect<readonly SentMessage[], SourceError> {
    return Effect.map(
      this.ask<{ readonly messages: readonly SentMessage[] }>(
        'GET',
        this.messages,
      ),
      ({ messages }) => messages,
    );
  }
}
