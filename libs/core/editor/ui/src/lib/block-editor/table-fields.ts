import {
  Component,
  ElementRef,
  Injector,
  afterNextRender,
  computed,
  inject,
  input,
  output,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Icon } from '@marketplace/design-system/icon';

type Rows = readonly (readonly string[])[];

/**
 * A small spreadsheet. Enter goes to the cell below and adds a row at the end;
 * cells copied from a spreadsheet land in as many cells here.
 */
@Component({
  selector: 'core-table-fields',
  imports: [Icon, TextPipe],
  templateUrl: './table-fields.html',
  styleUrl: './table-fields.scss',
})
export class TableFields {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly injector = inject(Injector);

  /** The first one names the columns. All have the same length. */
  readonly rows = input.required<Rows>();
  readonly disabled = input(false);
  readonly changed = output<Rows>();

  protected readonly columns = computed(() => this.rows()[0]?.length ?? 0);

  protected write(row: number, column: number, value: string): void {
    const rows = this.rows();
    this.changed.emit(rows.with(row, rows[row].with(column, value)));
  }

  protected paste(event: ClipboardEvent, row: number, column: number): void {
    const text = event.clipboardData?.getData('text/plain') ?? '';
    const cells = text
      .replace(/\r?\n$/, '')
      .split(/\r?\n/)
      .map((line) => line.split('\t'));
    if (cells.length === 1 && cells[0].length === 1) return;
    event.preventDefault();
    const height = Math.max(this.rows().length, row + cells.length);
    const width = Math.max(
      this.columns(),
      column + Math.max(...cells.map(({ length }) => length)),
    );
    this.changed.emit(
      Array.from({ length: height }, (_, y) =>
        Array.from(
          { length: width },
          (_, x) => cells[y - row]?.[x - column] ?? this.rows()[y]?.[x] ?? '',
        ),
      ),
    );
  }

  protected goDown(event: Event, row: number, column: number): void {
    event.preventDefault();
    if (row === this.rows().length - 1) this.addRow();
    afterNextRender(
      () =>
        this.host.nativeElement
          .querySelector<HTMLElement>(`[data-cell="${row + 1}-${column}"]`)
          ?.focus(),
      { injector: this.injector },
    );
  }

  protected addRow(): void {
    this.changed.emit([...this.rows(), Array(this.columns()).fill('')]);
  }

  protected addColumn(): void {
    this.changed.emit(this.rows().map((row) => [...row, '']));
  }

  protected removeRow(at: number): void {
    this.changed.emit(this.rows().toSpliced(at, 1));
  }

  protected removeColumn(at: number): void {
    this.changed.emit(this.rows().map((row) => row.toSpliced(at, 1)));
  }
}
