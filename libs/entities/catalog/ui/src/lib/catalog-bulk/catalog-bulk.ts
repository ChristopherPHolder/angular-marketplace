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
  CATALOG_STATUSES,
  Catalog,
  nextCatalogStatuses,
} from '@marketplace/entities/catalog/model';

import { CatalogLabel } from '../catalog-label/catalog-label';
import { CatalogTitlePipe } from '../catalog-title-pipe';

/** Tick several catalogs to take them out as a table or move them on together. */
@Component({
  selector: 'entity-catalog-bulk',
  imports: [CatalogLabel, CatalogTitlePipe, NumberPipe, TextPipe],
  templateUrl: './catalog-bulk.html',
  styleUrl: './catalog-bulk.scss',
})
export class CatalogBulk {
  readonly catalogs = input.required<readonly Catalog[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: Catalog['status'];
  }>();

  protected readonly chosen = signal<ReadonlySet<string>>(new Set());
  protected readonly csv = signal('');
  /** What every chosen one may become. */
  protected readonly steps = computed(() => {
    const picked = this.catalogs().filter(({ id }) => this.chosen().has(id));
    return CATALOG_STATUSES.filter(
      ({ value }) =>
        picked.length > 0 &&
        picked.every((one) => nextCatalogStatuses(one).includes(value)),
    );
  });

  protected move(status: Catalog['status']): void {
    this.moved.emit({ ids: [...this.chosen()], status });
    this.none();
  }

  protected tick(id: string): void {
    const next = new Set(this.chosen());
    if (!next.delete(id)) next.add(id);
    this.chosen.set(next);
  }

  protected all(): void {
    this.chosen.set(new Set(this.catalogs().map(({ id }) => id)));
  }

  protected none(): void {
    this.chosen.set(new Set());
    this.csv.set('');
  }

  protected exportChosen(): void {
    const columns = [
      'id',
      'status',
      'language',
      'validUntil',
      'updatedAt',
      'name',
    ] as const;
    const cell = (value: unknown) =>
      `"${(typeof value === 'object' ? JSON.stringify(value) : String(value ?? '')).replaceAll('"', '""')}"`;
    const rows = this.catalogs()
      .filter(({ id }) => this.chosen().has(id))
      .map((one) => columns.map((column) => cell(one[column])).join(','));
    this.csv.set([columns.join(','), ...rows].join('\n'));
  }
}
