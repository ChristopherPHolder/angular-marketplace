import { NgTemplateOutlet } from '@angular/common';
import {
  Component,
  booleanAttribute,
  computed,
  contentChildren,
  inject,
  input,
  model,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import {
  NOTHING_SELECTED,
  Selection,
  TableColumn,
  TableSort,
  nextSort,
  selectionState,
  toggleAll,
  toggleRange,
} from '@marketplace/core/tables/util';
import { TableCell } from './table-cell';

/**
 * A table that turns into cards where there is little room. It shows the rows
 * it gets: `core/tables/data-access` sorts them and takes one page.
 *
 * What is inside `coreBulkActions` appears once rows are chosen.
 */
@Component({
  selector: 'core-data-table',
  imports: [NgTemplateOutlet, TextPipe],
  templateUrl: './data-table.html',
  styleUrl: './data-table.scss',
})
export class DataTable<T> {
  /** What the table is about, for screen readers. */
  readonly label = input.required<string>();
  readonly columns = input.required<readonly TableColumn<T>[]>();
  readonly rows = input.required<readonly T[]>();
  readonly id = input.required<(row: T) => string>();
  /** What a row is called, such as its title, to tell the checkboxes apart. */
  readonly rowLabel = input<(row: T) => string>();
  readonly selectable = input(false, { transform: booleanAttribute });
  readonly busy = input(false, { transform: booleanAttribute });
  readonly emptyText = input('Nothing here yet');
  /** Cells of a table around this one, such as `core-record-table`. */
  readonly templates = input<readonly TableCell<T>[]>([]);

  readonly sort = model<TableSort>();
  readonly selected = model<Selection>(NOTHING_SELECTED);

  private readonly texts = inject(Texts);
  private readonly cells = contentChildren<TableCell<T>>(TableCell);
  private lastTouched = '';

  protected readonly drawn = computed(
    () =>
      new Map(
        [...this.templates(), ...this.cells()].map((cell) => [
          cell.coreTableCell(),
          cell.template,
        ]),
      ),
  );
  private readonly ids = computed(() => this.rows().map(this.id()));
  protected readonly state = computed(() =>
    selectionState(this.selected(), this.ids()),
  );
  protected readonly entries = computed(() =>
    this.rows().map((row, index) => {
      const id = this.ids()[index];
      const name = this.rowLabel()?.(row) ?? id;
      return { row, id, name, isSelected: this.selected().has(id) };
    }),
  );
  protected readonly sortable = computed(() =>
    this.columns().filter(({ isSortable }) => isSortable),
  );
  protected readonly width = computed(
    () => this.columns().length + (this.selectable() ? 1 : 0),
  );

  protected write({ value }: TableColumn<T>, row: T): string {
    const written = value(row);
    if (written === null || written === undefined || written === '') return '–';
    if (typeof written === 'number') return this.texts.number(written);
    if (typeof written === 'boolean') {
      return this.texts.text(written ? 'Yes' : 'No');
    }
    return written instanceof Date
      ? this.texts.date(written)
      : this.texts.text(written);
  }

  protected directionOf(key: string): TableSort['direction'] | undefined {
    const sort = this.sort();
    return sort?.key === key ? sort.direction : undefined;
  }

  protected press(key: string): void {
    this.sort.set(nextSort(this.sort(), key));
  }

  /** For cards, which have no headers to press. */
  protected choose(event: Event): void {
    const [key, direction] = (event.target as HTMLSelectElement).value.split(
      ' ',
    );
    this.sort.set(
      key ? { key, direction: direction as TableSort['direction'] } : undefined,
    );
  }

  protected toggle(id: string, { shiftKey }: MouseEvent): void {
    const from = shiftKey ? this.lastTouched : id;
    this.selected.update((all) => toggleRange(all, this.ids(), from, id));
    this.lastTouched = id;
  }

  protected toggleAll(): void {
    this.selected.update((all) => toggleAll(all, this.ids()));
  }
}
