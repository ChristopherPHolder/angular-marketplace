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
  CATEGORY_STATUSES,
  Category,
  nextCategoryStatuses,
} from '@marketplace/entities/category/model';

import { CategoryLabel } from '../category-label/category-label';
import { CategoryTitlePipe } from '../category-title-pipe';

/** Tick several categories to take them out as a table or move them on together. */
@Component({
  selector: 'entity-category-bulk',
  imports: [CategoryLabel, CategoryTitlePipe, NumberPipe, TextPipe],
  templateUrl: './category-bulk.html',
  styleUrl: './category-bulk.scss',
})
export class CategoryBulk {
  readonly categories = input.required<readonly Category[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: Category['status'];
  }>();

  protected readonly chosen = signal<ReadonlySet<string>>(new Set());
  protected readonly csv = signal('');
  /** What every chosen one may become. */
  protected readonly steps = computed(() => {
    const picked = this.categories().filter(({ id }) => this.chosen().has(id));
    return CATEGORY_STATUSES.filter(
      ({ value }) =>
        picked.length > 0 &&
        picked.every((one) => nextCategoryStatuses(one).includes(value)),
    );
  });

  protected move(status: Category['status']): void {
    this.moved.emit({ ids: [...this.chosen()], status });
    this.none();
  }

  protected tick(id: string): void {
    const next = new Set(this.chosen());
    if (!next.delete(id)) next.add(id);
    this.chosen.set(next);
  }

  protected all(): void {
    this.chosen.set(new Set(this.categories().map(({ id }) => id)));
  }

  protected none(): void {
    this.chosen.set(new Set());
    this.csv.set('');
  }

  protected exportChosen(): void {
    const columns = [
      'id',
      'status',
      'listings',
      'position',
      'featured',
      'name',
      'path',
    ] as const;
    const cell = (value: unknown) =>
      `"${(typeof value === 'object' ? JSON.stringify(value) : String(value ?? '')).replaceAll('"', '""')}"`;
    const rows = this.categories()
      .filter(({ id }) => this.chosen().has(id))
      .map((one) => columns.map((column) => cell(one[column])).join(','));
    this.csv.set([columns.join(','), ...rows].join('\n'));
  }
}
