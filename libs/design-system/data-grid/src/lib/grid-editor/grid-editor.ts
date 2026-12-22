import {
  Component,
  ElementRef,
  afterNextRender,
  input,
  output,
  viewChild,
} from '@angular/core';
import { GridColumn } from '../data-grid/grid-column';

/** Where to go on once a cell is written. */
export type GridStep = 'stay' | 'down' | 'up' | 'next' | 'previous';

/** The field in the one cell somebody writes in. */
@Component({
  selector: 'ds-grid-editor',
  template: `@if (column().type === 'choice') {
      <select
        #field
        [attr.aria-label]="label()"
        (keydown)="type($event)"
        (change)="finish('stay')"
        (blur)="finish('stay')"
      >
        <option value=""></option>
        @for (option of column().options; track option.value) {
          <option [value]="option.value" [selected]="option.label === text()">
            {{ option.label }}
          </option>
        }
      </select>
    } @else {
      <input
        #field
        [type]="column().type === 'date' ? 'date' : 'text'"
        [attr.inputmode]="column().type === 'number' ? 'decimal' : null"
        [attr.aria-label]="label()"
        [value]="text()"
        (keydown)="type($event)"
        (blur)="finish('stay')"
      />
    }`,
  styles: `
    :host {
      position: absolute;
      inset: 0;
    }
    input,
    select {
      box-sizing: border-box;
      inline-size: 100%;
      block-size: 100%;
      padding-inline: calc(var(--space) * 3);
      border: 2px solid var(--color-focus);
      border-radius: 0;
      outline: 0;
      background: var(--color-background);
      color: var(--color-text);
      /* Below 16px, phones zoom in on the field. */
      font: 400 1rem var(--font-body);
    }
  `,
})
export class GridEditor {
  readonly column = input.required<GridColumn>();
  readonly label = input.required<string>();
  /** To start with: what the cell says, or the letter somebody typed. */
  readonly text = input.required<string>();

  readonly written = output<{ readonly text: string; readonly go: GridStep }>();
  readonly canceled = output<void>();

  private readonly field =
    viewChild.required<ElementRef<HTMLInputElement | HTMLSelectElement>>(
      'field',
    );
  private isOver = false;

  constructor() {
    afterNextRender(() => {
      const field = this.field().nativeElement;
      field.focus();
      // Behind the letter somebody typed, which would be typed over otherwise.
      if (field instanceof HTMLInputElement && field.type === 'text') {
        field.setSelectionRange(field.value.length, field.value.length);
      }
    });
  }

  protected type(event: KeyboardEvent): void {
    const { key, shiftKey } = event;
    if (key === 'Escape') this.cancel();
    else if (key === 'Enter') this.finish(shiftKey ? 'up' : 'down');
    else if (key === 'Tab') this.finish(shiftKey ? 'previous' : 'next');
    else return event.stopPropagation();
    event.preventDefault();
    event.stopPropagation();
  }

  protected finish(go: GridStep): void {
    // Taking the field away is leaving it, too.
    if (this.isOver) return;
    this.isOver = true;
    this.written.emit({ text: this.field().nativeElement.value, go });
  }

  private cancel(): void {
    this.isOver = true;
    this.canceled.emit();
  }
}
