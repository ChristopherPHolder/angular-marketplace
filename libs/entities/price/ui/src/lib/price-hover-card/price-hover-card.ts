import { Component, DestroyRef, inject, input, signal } from '@angular/core';

import { Price } from '@marketplace/entities/price/model';

import { PriceHighlight } from '../price-highlight/price-highlight';
import { PriceLabel } from '../price-label/price-label';

let nextId = 0;

/** Moving the mouse across a page shouldn't open ten of them. In milliseconds. */
const DELAY = 250;

/** Its name, and more about it next to it when somebody points at it or reaches it with the keyboard. Escape puts it away. */
@Component({
  selector: 'entity-price-hover-card',
  imports: [PriceHighlight, PriceLabel],
  templateUrl: './price-hover-card.html',
  styleUrl: './price-hover-card.scss',
  host: {
    '(pointerenter)': 'point($event)',
    '(pointerleave)': 'close()',
    '(focusin)': 'isOpen.set(true)',
    '(focusout)': 'close()',
    '(keydown.escape)': 'close()',
  },
})
export class PriceHoverCard {
  readonly price = input.required<Price>();

  protected readonly panelId = `entity-price-hover-card-${nextId++}`;
  protected readonly isOpen = signal(false);
  private timer?: ReturnType<typeof setTimeout>;

  constructor() {
    inject(DestroyRef).onDestroy(() => clearTimeout(this.timer));
  }

  /** A finger can't point: a tap moves the focus here instead. */
  protected point({ pointerType }: PointerEvent): void {
    if (pointerType === 'touch') return;
    clearTimeout(this.timer);
    this.timer = setTimeout(() => this.isOpen.set(true), DELAY);
  }

  protected close(): void {
    clearTimeout(this.timer);
    this.isOpen.set(false);
  }
}
