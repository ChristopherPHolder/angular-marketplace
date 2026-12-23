import {
  Component,
  booleanAttribute,
  computed,
  input,
  output,
  signal,
} from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  DOCUMENT_STATUSES,
  Document,
  nextDocumentStatuses,
} from '@marketplace/entities/document/model';

import { DocumentLabel } from '../document-label/document-label';
import { DocumentTitlePipe } from '../document-title-pipe';

/** Tick several documents to take them out as a table or move them on together. */
@Component({
  selector: 'entity-document-bulk',
  imports: [DocumentLabel, DocumentTitlePipe, NumberPipe, TextPipe],
  templateUrl: './document-bulk.html',
  styleUrl: './document-bulk.scss',
})
export class DocumentBulk {
  readonly documents = input.required<readonly Document[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: Document['status'];
  }>();

  protected readonly chosen = signal<ReadonlySet<string>>(new Set());
  protected readonly csv = signal('');
  /** What every chosen one may become. */
  protected readonly steps = computed(() => {
    const picked = this.documents().filter(({ id }) => this.chosen().has(id));
    return DOCUMENT_STATUSES.filter(
      ({ value }) =>
        picked.length > 0 &&
        picked.every((one) => nextDocumentStatuses(one).includes(value)),
    );
  });

  protected move(status: Document['status']): void {
    this.moved.emit({ ids: [...this.chosen()], status });
    this.none();
  }

  protected tick(id: string): void {
    const next = new Set(this.chosen());
    if (!next.delete(id)) next.add(id);
    this.chosen.set(next);
  }

  protected all(): void {
    this.chosen.set(new Set(this.documents().map(({ id }) => id)));
  }

  protected none(): void {
    this.chosen.set(new Set());
    this.csv.set('');
  }

  protected exportChosen(): void {
    const columns = [
      'id',
      'status',
      'kind',
      'visibility',
      'amount',
      'startsAt',
      'aboutKind',
    ] as const;
    const cell = (value: unknown) =>
      `"${(typeof value === 'object' ? JSON.stringify(value) : String(value ?? '')).replaceAll('"', '""')}"`;
    const rows = this.documents()
      .filter(({ id }) => this.chosen().has(id))
      .map((one) => columns.map((column) => cell(one[column])).join(','));
    this.csv.set([columns.join(','), ...rows].join('\n'));
  }
}
