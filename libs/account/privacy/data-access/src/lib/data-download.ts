import { Service, inject, signal } from '@angular/core';
import { FileSaver } from '@marketplace/core/documents/data-access';
import { Privacy } from './privacy';
import { recordTable } from './record-table';

/** `json` is one file for other programs, `csv` one table for each kind. */
export type DownloadFormat = 'json' | 'csv';

/**
 * Collects what somebody wants to take away, one kind after the other, and
 * hands it over as files. Nothing is prepared on a server and lies around there.
 */
@Service({ autoProvided: false })
export class DataDownload {
  private readonly privacy = inject(Privacy);
  private readonly saver = inject(FileSaver);
  private readonly finished = signal(0);

  /** How many kinds are there already. */
  readonly done = this.finished.asReadonly();

  async start(kinds: readonly string[], format: DownloadFormat): Promise<void> {
    this.finished.set(0);
    const found: Record<string, readonly Readonly<Record<string, unknown>>[]> =
      {};
    for (const kind of kinds) {
      found[kind] = await this.privacy.records(kind);
      this.finished.update((count) => count + 1);
    }
    if (format === 'json') {
      const text = JSON.stringify(found, undefined, 2);
      return this.saver.save('my-data.json', text, 'application/json');
    }
    for (const [kind, items] of Object.entries(found)) {
      this.saver.saveCsv(`my-data-${kind}`, recordTable(items));
    }
  }
}
