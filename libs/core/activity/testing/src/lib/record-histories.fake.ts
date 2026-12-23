import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import {
  RecordAddress,
  RecordHistories,
} from '@marketplace/core/activity/data-access';
import { RecordEntry } from '@marketplace/core/activity/util';
import { ApiError } from '@marketplace/core/api/util';

/**
 * Histories in memory. Whoever is signed in writes as `Noor Vale`.
 *
 * ```ts
 * const histories = TestBed.inject(RecordHistoriesFake);
 * histories.setEntries({ entities: 'listings', id: 'demo:1' }, [entry]);
 * histories.refuse(503);
 * expect(histories.entriesOf(listing)).toMatchObject([{ kind: 'said' }]);
 * ```
 */
@Service({ autoProvided: false })
export class RecordHistoriesFake
  implements Pick<RecordHistories, 'of' | 'say' | 'note' | 'forget'>
{
  private readonly entries = new Map<string, readonly RecordEntry[]>();
  private refusal?: number;
  private count = 0;

  setEntries(record: RecordAddress, entries: readonly RecordEntry[]): void {
    this.entries.set(keyOf(record), entries);
  }

  entriesOf(record: RecordAddress): readonly RecordEntry[] {
    return this.entries.get(keyOf(record)) ?? [];
  }

  /** Everything fails with this status, until it is `undefined` again. */
  refuse(status: number | undefined): void {
    this.refusal = status;
  }

  async of(record: RecordAddress): Promise<readonly RecordEntry[]> {
    this.check();
    return this.entriesOf(record);
  }

  async say(record: RecordAddress, text: string): Promise<RecordEntry> {
    return this.write(record, 'said', text);
  }

  async note(record: RecordAddress, text: string): Promise<RecordEntry> {
    return this.write(record, 'noted', text);
  }

  async forget(record: RecordAddress, entryId: string): Promise<void> {
    this.check();
    this.setEntries(
      record,
      this.entriesOf(record).filter(({ id }) => id !== entryId),
    );
  }

  private write(
    record: RecordAddress,
    kind: 'said' | 'noted',
    text: string,
  ): RecordEntry {
    this.check();
    this.count++;
    const written: RecordEntry = {
      id: `written-${this.count}`,
      at: new Date(Date.UTC(2026, 2, 9, 12, this.count)).toISOString(),
      kind,
      side: 'staff',
      personName: 'Noor Vale',
      text,
      isMine: true,
    };
    this.setEntries(record, [...this.entriesOf(record), written]);
    return written;
  }

  private check(): void {
    if (this.refusal) throw new ApiError(this.refusal, 'It failed on purpose');
  }
}

const keyOf = ({ entities, id }: RecordAddress) => `${entities}/${id}`;

export function provideRecordHistoriesFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    RecordHistoriesFake,
    { provide: RecordHistories, useExisting: RecordHistoriesFake },
  ]);
}
