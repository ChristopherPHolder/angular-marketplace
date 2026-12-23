import { Service, inject } from '@angular/core';
import { RecordEntry } from '@marketplace/core/activity/util';
import { ApiClient } from '@marketplace/core/api/util';
import { MarketStore } from '@marketplace/core/configuration/util';

/** Which record: `{ entities: 'listings', id: 'demo:12' }`. */
export interface RecordAddress {
  /** Its plural, as in the addresses of the backend. */
  readonly entities: string;
  readonly id: string;
}

/**
 * What happened to a record, and what people wrote about it. The backend only
 * answers those who may follow the record itself.
 */
@Service()
export class RecordHistories {
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);

  async of(record: RecordAddress): Promise<readonly RecordEntry[]> {
    const { items } = await this.api.get<{ items: readonly RecordEntry[] }>(
      this.path(record),
    );
    return items;
  }

  /** Both sides read it. It stays, so nobody can say something else later. */
  say(record: RecordAddress, text: string): Promise<RecordEntry> {
    return this.api.post(this.path(record), { kind: 'said', text });
  }

  /** Only for people on the same side. */
  note(record: RecordAddress, text: string): Promise<RecordEntry> {
    return this.api.post(this.path(record), { kind: 'noted', text });
  }

  /** Only a note of one's own. */
  forget(record: RecordAddress, entryId: string): Promise<void> {
    return this.api.delete(
      `${this.path(record)}/${encodeURIComponent(entryId)}`,
    );
  }

  private path({ entities, id }: RecordAddress): string {
    const { market } = this.market.configuration();
    return `markets/${market}/history/${entities}/${encodeURIComponent(id)}`;
  }
}
