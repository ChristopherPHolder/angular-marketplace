import {
  Component,
  ElementRef,
  Injector,
  afterNextRender,
  computed,
  inject,
  input,
  linkedSignal,
  model,
  output,
} from '@angular/core';
import { FormValueControl } from '@angular/forms/signals';
import {
  RowColumn,
  cellsOf,
  plainCell,
  rowOf,
} from '@marketplace/core/forms/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Button } from '@marketplace/design-system/button';
import { Icon } from '@marketplace/design-system/icon';
import { UniqueIds } from '@marketplace/toolkit/ids';

interface Line {
  readonly id: string;
  readonly cells: readonly string[];
}

/**
 * A small table to fill in, one line after the other. On a phone the cells of
 * a line stand below each other. Its value has one text per line, see `rowOf()`.
 */
@Component({
  selector: 'core-rows-control',
  imports: [Button, Icon, TextPipe],
  templateUrl: './rows-control.html',
  styleUrl: './rows-control.scss',
  host: { '(focusout)': 'leave($event)' },
})
export class RowsControl implements FormValueControl<readonly string[]> {
  readonly columns = input.required<readonly RowColumn[]>();
  /** How many lines there can be. */
  readonly most = input<number>();
  readonly value = model<readonly string[]>([]);
  readonly touch = output<void>();

  private readonly ids = inject(UniqueIds);
  private readonly injector = inject(Injector);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  /** Also a line nobody has filled in yet, which isn't part of the value. */
  private readonly lines = linkedSignal<readonly string[], readonly Line[]>({
    source: this.value,
    computation: (rows, previous) =>
      // What was typed here comes back the same, and mustn't be typed over.
      previous && isSame(rowsOf(previous.value), rows)
        ? previous.value
        : rows.map((row) => this.lineOf(cellsOf(row, this.columns()))),
  });
  /** Numbered like the lines of the value, so a problem can name one. */
  protected readonly shown = computed(() => {
    let number = 0;
    return this.lines().map((line) => ({
      ...line,
      number: rowOf(line.cells) ? ++number : undefined,
    }));
  });
  protected readonly isFull = computed(
    () => this.lines().length >= (this.most() ?? Infinity),
  );

  protected change(id: string, column: number, text: string): void {
    this.update(
      this.lines().map((line) =>
        line.id === id
          ? {
              id,
              cells: line.cells.map((cell, index) =>
                index === column ? plainCell(text) : cell,
              ),
            }
          : line,
      ),
    );
  }

  protected add(): void {
    const empty = this.lines().find(({ cells }) => !rowOf(cells));
    const line = empty ?? this.lineOf(this.columns().map(() => ''));
    if (!empty) this.update([...this.lines(), line]);
    this.goTo(`[data-line="${line.id}"] :is(input, select)`);
  }

  /** Goes on with the line that takes its place, or the one before. */
  protected remove(id: string): void {
    const index = this.lines().findIndex((line) => line.id === id);
    this.update(this.lines().filter((line) => line.id !== id));
    const next = this.lines()[index] ?? this.lines()[index - 1];
    this.goTo(next ? `[data-line="${next.id}"] .remove` : '.add');
  }

  protected move(id: string, by: -1 | 1): void {
    const lines = [...this.lines()];
    const from = lines.findIndex((line) => line.id === id);
    lines.splice(from + by, 0, ...lines.splice(from, 1));
    this.update(lines);
    const buttons = by < 0 ? ['.up', '.down'] : ['.down', '.up'];
    this.goTo(
      ...buttons.map((button) => `[data-line="${id}"] ${button}:enabled`),
    );
  }

  protected leave({ relatedTarget }: FocusEvent): void {
    const isInside = this.host.nativeElement.contains(relatedTarget as Node);
    if (!isInside) this.touch.emit();
  }

  private update(lines: readonly Line[]): void {
    this.lines.set(lines);
    this.value.set(rowsOf(lines));
  }

  private lineOf(cells: readonly string[]): Line {
    return { id: this.ids.next('core-line'), cells };
  }

  /** The first one there is, once the lines are drawn. */
  private goTo(...selectors: readonly string[]): void {
    afterNextRender(
      () => {
        const host = this.host.nativeElement;
        selectors
          .map((selector) => host.querySelector<HTMLElement>(selector))
          .find((element) => element !== null)
          ?.focus();
      },
      { injector: this.injector },
    );
  }
}

const rowsOf = (lines: readonly Line[]): readonly string[] =>
  lines.map(({ cells }) => rowOf(cells)).filter(Boolean);

const isSame = (some: readonly string[], others: readonly string[]) =>
  some.length === others.length &&
  some.every((row, index) => row === others[index]);
