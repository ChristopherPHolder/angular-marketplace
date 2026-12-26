import { Effect } from 'effect';
import {
  PageRequest,
  ProviderPage,
  ProviderRecords,
  ProviderResponse,
  SourceError,
} from '@marketplace/core/sources/util';
import type { MediaHostInputs, MediaHostRecords } from './media-host-records';
import type {
  FileAnnouncement,
  UploadState,
  UploadTicketRecord,
} from './uploads';

interface Listed {
  readonly resources: readonly unknown[];
  readonly next_cursor?: string;
}

/**
 * Hands out a cursor as long as there is more, and counts time in milliseconds. A file never
 * comes through here: whoever has a ticket sends it to the address on it.
 */
export class MediaHostAccount extends ProviderRecords<
  MediaHostRecords,
  MediaHostInputs
> {
  readonly provider = 'media host';
  protected readonly address = 'https://media.invalid/api/v1';
  protected readonly firstPage = 'max_results=40';
  protected override readonly changesWith = 'PATCH';

  protected headersOf(key: string) {
    return {
      Authorization: `Basic ${btoa(`${this.market}:${key}`)}`,
    };
  }

  protected reasonIn({ error }: { error?: { message?: string } }) {
    return error?.message;
  }

  protected pageIn(
    answer: Listed,
    { ask }: PageRequest,
  ): ProviderPage<unknown> {
    const { resources: items, next_cursor: next } = answer;
    const after =
      next && `max_results=40&next_cursor=${encodeURIComponent(next)}`;
    return { items, next: after && ask(after) };
  }

  protected override pauseIn({ headers }: ProviderResponse): number {
    return Number(headers['retry-after-ms'] ?? 1000);
  }

  /** Reserves a place for one file, for a quarter of an hour. */
  announce(
    file: FileAnnouncement,
  ): Effect.Effect<UploadTicketRecord, SourceError> {
    return this.ask('POST', `/${this.market}/uploads`, file);
  }

  /** Whether the file is there by now, and what they see in it. */
  arrival(ticket: string): Effect.Effect<UploadState, SourceError> {
    return this.ask('GET', this.upload(ticket));
  }

  /** Deletes the file as well. */
  discard(ticket: string): Effect.Effect<void, SourceError> {
    return Effect.asVoid(this.send('DELETE', this.upload(ticket)));
  }

  private upload(ticket: string): string {
    return `/${this.market}/uploads/${encodeURIComponent(ticket)}`;
  }
}
