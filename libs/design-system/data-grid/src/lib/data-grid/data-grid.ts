import {
  Component,
  DOCUMENT,
  DestroyRef,
  ElementRef,
  Injector,
  afterNextRender,
  computed,
  inject,
  input,
  linkedSignal,
  model,
  output,
  signal,
} from '@angular/core';
import { Icon } from '@marketplace/design-system/icon';
import { UniqueIds } from '@marketplace/toolkit/ids';
import { GridEditor, GridStep } from '../grid-editor/grid-editor';
import { fromClipboard, toClipboard } from './clipboard';
import {
  GridChange,
  GridColumn,
  GridValue,
  readCell,
  textOf,
} from './grid-column';
import {
  GridPlace,
  isInRange,
  placeAfterKey,
  rangeBetween,
} from './grid-range';

export interface GridSort {
  readonly column: string;
  readonly direction: 'ascending' | 'descending';
}

const WIDTH = 160;
const NARROWEST = 64;
/** For an arrow key, in pixels. */
const WIDER = 16;
/** Rows above and below what can be seen, so scrolling stays smooth. */
const SPARE = 6;

/**
 * A table to work in like in a spreadsheet. Arrow keys go from cell to cell,
 * with Shift they choose several. Enter or typing writes in a cell, Delete
 * empties what is chosen, and copy and paste work with other programs.
 *
 * It says what somebody wrote with `changed`, and shows what `rows` say. Only
 * the rows in sight are drawn, so there can be many thousands.
 */
@Component({
  selector: 'ds-data-grid',
  imports: [GridEditor, Icon],
  templateUrl: './data-grid.html',
  styleUrl: './data-grid.scss',
  host: {
    '[style.--row]': 'rowHeight() + "px"',
    '[style.--columns]': 'template()',
    '[style.max-block-size]': 'height()',
    '(scroll)': 'follow()',
  },
})
export class DataGrid<T extends object> {
  readonly label = input.required<string>();
  readonly columns = input.required<readonly GridColumn[]>();
  readonly rows = input.required<readonly T[]>();
  /** What stays the same about a row, such as its id. */
  readonly rowId = input.required<(row: T) => string>();
  /** Shown instead of the plain value, such as a price with its currency. */
  readonly format =
    input<(value: unknown, column: GridColumn) => string>(textOf);
  /** What is wrong with a cell. */
  readonly problemOf = input<
    (row: T, column: GridColumn) => string | undefined
  >(() => undefined);
  readonly rowHeight = input(44);
  readonly height = input('32rem');
  readonly emptyText = input.required<string>();
  /** How the keys work, read out after the name of the grid. */
  readonly help = input<string>();

  readonly sort = model<GridSort>();
  /** In pixels, by the name of the column. */
  readonly widths = model<Readonly<Record<string, number>>>({});

  /** All cells of one paste or one Delete come together. */
  readonly changed = output<readonly GridChange<T>[]>();
  /** Words that don’t fit their column, such as "many" for a number. */
  readonly refused = output<{
    readonly text: string;
    readonly column: string;
  }>();

  protected readonly id = inject(UniqueIds).next('ds-data-grid');
  private readonly host: HTMLElement = inject(ElementRef).nativeElement;
  private readonly injector = inject(Injector);
  private readonly scrolled = signal(0);
  /** A guess until there is a layout, so the server draws a first screen too. */
  private readonly visibleHeight = signal(480);

  protected readonly active = linkedSignal<number, GridPlace>({
    source: () => this.rows().length,
    computation: (length, previous) => ({
      row: Math.min(previous?.value.row ?? 0, length - 1),
      column: previous?.value.column ?? 0,
    }),
  });
  /** The other corner of what is chosen. */
  private readonly anchor = signal<GridPlace | undefined>(undefined);
  protected readonly range = computed(() =>
    rangeBetween(this.anchor() ?? this.active(), this.active()),
  );
  protected readonly editing = signal<string | undefined>(undefined);

  private readonly sizes = computed(() =>
    this.columns().map(
      ({ name, width = WIDTH }) => this.widths()[name] ?? width,
    ),
  );
  protected readonly template = computed(() =>
    this.sizes()
      .map((size) => `minmax(${size}px, ${size}fr)`)
      .join(' '),
  );
  protected readonly shown = computed(() => {
    const height = this.rowHeight();
    const first = Math.max(0, Math.floor(this.scrolled() / height) - SPARE);
    const count = Math.ceil(this.visibleHeight() / height) + 2 * SPARE;
    const indexes = this.rows()
      .slice(first, first + count)
      .map((_, offset) => first + offset);
    // The focus is lost when its cell goes away, so that row always stays.
    const { row } = this.active();
    if (row >= 0 && !indexes.includes(row)) indexes.push(row);
    return indexes.map((index) => ({ index, row: this.rows()[index] }));
  });

  constructor() {
    const view = inject(DOCUMENT).defaultView;
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      this.follow();
      if (!view?.ResizeObserver) return;
      const observer = new view.ResizeObserver(() => this.follow());
      observer.observe(this.host);
      destroyRef.onDestroy(() => observer.disconnect());
    });
  }

  protected follow(): void {
    this.scrolled.set(this.host.scrollTop);
    if (this.host.clientHeight) this.visibleHeight.set(this.host.clientHeight);
  }

  protected valueOf(row: T, { name }: GridColumn): unknown {
    return (row as Readonly<Record<string, unknown>>)[name];
  }

  protected isActive(row: number, column: number): boolean {
    const active = this.active();
    return active.row === row && active.column === column;
  }

  protected isChosen(row: number, column: number): boolean {
    return !!this.anchor() && isInRange(this.range(), { row, column });
  }

  protected directionOf({ name }: GridColumn): GridSort['direction'] | null {
    const sort = this.sort();
    return sort?.column === name ? sort.direction : null;
  }

  protected textIn(row: T, column: GridColumn): string {
    return textOf(this.valueOf(row, column), column);
  }

  protected press(event: MouseEvent, row: number, column: number): void {
    if (event.shiftKey) {
      // Browsers would mark the words between the two cells.
      event.preventDefault();
      this.goTo({ row, column }, true);
    } else {
      this.anchor.set(undefined);
      this.active.set({ row, column });
    }
  }

  protected type(event: KeyboardEvent): void {
    const { row, column } = this.active();
    const size = { rows: this.rows().length, columns: this.columns().length };
    if (row < 0 && event.altKey && this.resizeByKey(event)) return;
    const page = Math.floor(this.visibleHeight() / this.rowHeight()) - 1;
    const next = placeAfterKey(
      { row, column },
      this.inReadingOrder(event),
      size,
      page,
    );
    if (next) this.goTo(next, event.shiftKey);
    else if (row < 0) {
      if (event.key !== 'Enter' && event.key !== ' ') return;
      this.sortBy(this.columns()[column]);
    } else if (!this.write(event)) return;
    event.preventDefault();
  }

  /** @returns whether the key did something */
  private write({ key, ctrlKey, metaKey, altKey }: KeyboardEvent): boolean {
    const column = this.columns()[this.active().column];
    const row = this.rows()[this.active().row];
    if (!row || ctrlKey || metaKey || altKey) return false;
    if (key === 'Delete' || key === 'Backspace') {
      this.fill('');
      return true;
    }
    if (key === 'Escape') {
      const hadRange = !!this.anchor();
      this.anchor.set(undefined);
      return hadRange;
    }
    if (column.readonly) return false;
    if (column.type === 'yes-no') {
      if (key !== 'Enter' && key !== ' ') return false;
      this.toggle(row, column);
      return true;
    }
    if (key === 'Enter' || key === 'F2') {
      this.edit();
      return true;
    }
    // A letter starts over with it. A date field wants its own keys.
    if (key.length !== 1 || column.type === 'date') return false;
    this.anchor.set(undefined);
    this.editing.set(column.type === 'choice' ? this.textIn(row, column) : key);
    return true;
  }

  protected edit(): void {
    const { row, column } = this.active();
    const at = this.columns()[column];
    if (!at || at.readonly || at.type === 'yes-no' || row < 0) return;
    this.anchor.set(undefined);
    this.editing.set(this.textIn(this.rows()[row], at));
  }

  protected toggle(row: T, column: GridColumn): void {
    if (column.readonly) return;
    const value = !this.valueOf(row, column);
    this.changed.emit([{ row, column: column.name, value }]);
  }

  protected finish(text: string, go: GridStep): void {
    const { row, column } = this.active();
    this.editing.set(undefined);
    this.change([{ row, column, text }]);
    if (go === 'stay') return;
    const next = {
      down: { row: Math.min(row + 1, this.rows().length - 1), column },
      up: { row: Math.max(row - 1, 0), column },
      next: { row, column: Math.min(column + 1, this.columns().length - 1) },
      previous: { row, column: Math.max(column - 1, 0) },
    }[go];
    this.goTo(next);
  }

  protected cancel(): void {
    this.editing.set(undefined);
    this.goTo(this.active());
  }

  protected copy(event: ClipboardEvent): void {
    if (this.editing() !== undefined || this.active().row < 0) return;
    const { rows, columns } = this.range();
    const cells = this.rows()
      .slice(rows[0], rows[1] + 1)
      .map((row) =>
        this.columns()
          .slice(columns[0], columns[1] + 1)
          .map((column) => this.textIn(row, column)),
      );
    event.clipboardData?.setData('text/plain', toClipboard(cells));
    event.preventDefault();
  }

  protected paste(event: ClipboardEvent): void {
    if (this.editing() !== undefined || this.active().row < 0) return;
    event.preventDefault();
    const cells = fromClipboard(
      event.clipboardData?.getData('text/plain') ?? '',
    );
    if (cells.length === 1 && cells[0].length === 1) {
      return this.fill(cells[0][0]);
    }
    const { rows, columns } = this.range();
    this.change(
      cells.flatMap((line, down) =>
        line.map((text, across) => ({
          row: rows[0] + down,
          column: columns[0] + across,
          text,
        })),
      ),
    );
  }

  protected sortBy(column: GridColumn): void {
    if (!column.sortable) return;
    const direction = this.directionOf(column);
    this.sort.set(
      direction === 'descending'
        ? undefined
        : {
            column: column.name,
            direction: direction ? 'descending' : 'ascending',
          },
    );
  }

  /** Follows the pointer from the edge of a header until it is let go. */
  protected pull(event: PointerEvent, index: number): void {
    event.preventDefault();
    event.stopPropagation();
    const edge = event.target as HTMLElement;
    const width = edge.closest('.cell')?.getBoundingClientRect().width ?? WIDTH;
    const direction = this.host.closest('[dir=rtl]') ? -1 : 1;
    edge.setPointerCapture?.(event.pointerId);
    edge.onpointermove = ({ clientX }) =>
      this.resize(index, width + (clientX - event.clientX) * direction);
    edge.onpointerup = edge.onpointercancel = () => (edge.onpointermove = null);
  }

  private resizeByKey(event: KeyboardEvent): boolean {
    const { key } = this.inReadingOrder(event);
    const by = key === 'ArrowRight' ? WIDER : key === 'ArrowLeft' ? -WIDER : 0;
    if (!by) return false;
    const { column } = this.active();
    this.resize(column, this.sizes()[column] + by);
    event.preventDefault();
    return true;
  }

  private resize(index: number, width: number): void {
    const { name } = this.columns()[index];
    this.widths.update((widths) => ({
      ...widths,
      [name]: Math.round(Math.max(NARROWEST, width)),
    }));
  }

  /** The same in every cell that is chosen. */
  private fill(text: string): void {
    const { rows, columns } = this.range();
    const cells = [];
    for (let row = rows[0]; row <= rows[1]; row++) {
      for (let column = columns[0]; column <= columns[1]; column++) {
        cells.push({ row, column, text });
      }
    }
    this.change(cells);
  }

  private change(cells: readonly (GridPlace & { text: string })[]): void {
    const changes = cells.flatMap((cell): GridChange<T>[] => {
      const row = this.rows()[cell.row];
      const column = this.columns()[cell.column];
      if (!row || !column || column.readonly) return [];
      const read = readCell(cell.text, column);
      if (!read) {
        this.refused.emit({ text: cell.text, column: column.name });
        return [];
      }
      return isSame(this.valueOf(row, column), read.value)
        ? []
        : [{ row, column: column.name, value: read.value }];
    });
    if (changes.length) this.changed.emit(changes);
  }

  private goTo(place: GridPlace, extend = false): void {
    if (extend) this.anchor.update((anchor) => anchor ?? this.active());
    else this.anchor.set(undefined);
    this.active.set(place);
    this.scrollTo(place);
    afterNextRender(
      () =>
        this.host
          .querySelector<HTMLElement>('.cell[tabindex="0"]')
          ?.focus({ preventScroll: true }),
      { injector: this.injector },
    );
  }

  /** Just as far as it has to, and not below the header or the first column. */
  private scrollTo({ row, column }: GridPlace): void {
    const height = this.rowHeight();
    const top = Math.max(0, row) * height;
    const room = this.visibleHeight() - 2 * height;
    const { scrollTop, scrollLeft, clientWidth } = this.host;
    if (top < scrollTop) this.host.scrollTop = top;
    else if (top > scrollTop + room) this.host.scrollTop = top - room;

    const before = this.sizes()
      .slice(0, column)
      .reduce((sum, size) => sum + size, 0);
    const [first] = this.sizes();
    const isRtl = !!this.host.closest('[dir=rtl]');
    const from = Math.abs(scrollLeft);
    const after = before + this.sizes()[column] - clientWidth;
    const to =
      column && before - first < from
        ? before - first
        : after > from
          ? after
          : from;
    if (column) this.host.scrollLeft = isRtl ? -to : to;
    this.follow();
  }

  /** Left is back only where people read from left to right. */
  private inReadingOrder({ key, ctrlKey, metaKey }: KeyboardEvent) {
    const isRtl = !!this.host.closest('[dir=rtl]');
    const other = { ArrowLeft: 'ArrowRight', ArrowRight: 'ArrowLeft' }[key];
    return { key: (isRtl && other) || key, ctrlKey, metaKey };
  }
}

const isSame = (before: unknown, value: GridValue) =>
  (before ?? null) === value || (before === undefined && value === '');
