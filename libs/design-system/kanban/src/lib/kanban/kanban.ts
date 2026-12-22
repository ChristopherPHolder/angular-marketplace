import { NgTemplateOutlet } from '@angular/common';
import {
  Component,
  ElementRef,
  Injector,
  TemplateRef,
  afterNextRender,
  computed,
  contentChild,
  inject,
  input,
  model,
  output,
  signal,
} from '@angular/core';
import { UniqueIds } from '@marketplace/toolkit/ids';
import { Icon } from '@marketplace/design-system/icon';
import { KanbanColumn, KanbanPlace, moveCard, placeOf } from './move-card';

export interface KanbanMove<T> {
  readonly card: T;
  readonly from: KanbanPlace;
  readonly to: KanbanPlace;
}

interface Lifted<T> {
  readonly card: T;
  readonly from: KanbanPlace;
  /** To go back to when someone changes their mind. */
  readonly before: readonly KanbanColumn<T>[];
  /** Where the pointer holds the card, from its corner. Missing when a keyboard does. */
  readonly grip?: { readonly x: number; readonly y: number };
}

/** This close to the side, in pixels, the board scrolls along. */
const EDGE = 48;

/**
 * Cards in columns, such as orders by state. Drag a card by its handle, or press
 * Space on the handle, move it with the arrow keys and press Space again. Escape
 * puts it back.
 *
 * What a card shows comes in an `<ng-template let-card>`.
 */
@Component({
  selector: 'ds-kanban',
  imports: [Icon, NgTemplateOutlet],
  templateUrl: './kanban.html',
  styleUrl: './kanban.scss',
  host: {
    role: 'group',
    '[attr.aria-label]': 'label()',
    '[class.moving]': 'lifted()?.grip',
    '(pointermove)': 'drag($event)',
    '(pointerup)': 'drop()',
    '(pointercancel)': 'putBack()',
    '(keydown.escape)': 'cancel($event)',
  },
})
export class Kanban<T> {
  readonly columns = model.required<readonly KanbanColumn<T>[]>();
  readonly label = input.required<string>();
  /** Names the handle of a card, such as "Move order 1042". */
  readonly handleLabel = input.required<(card: T) => string>();
  /** Read out while a card moves, such as "Order 1042, Packed, 2 of 5". */
  readonly placeText =
    input.required<
      (card: T, column: string, place: number, total: number) => string
    >();
  /** Shown in a column without cards. */
  readonly emptyText = input.required<string>();
  /** How to use the handle with a keyboard, read out after its name. */
  readonly help = input<string>();
  readonly disabled = input(false);

  /** Once, when a card is let go somewhere else. */
  readonly moved = output<KanbanMove<T>>();

  protected readonly content =
    contentChild.required<TemplateRef<{ $implicit: T }>>(TemplateRef);
  protected readonly id = inject(UniqueIds).next('ds-kanban');
  protected readonly lifted = signal<Lifted<T> | null>(null);
  protected readonly announcement = computed(() => {
    const lifted = this.lifted();
    const place = lifted && placeOf(this.columns(), lifted.card);
    const column = this.columns().find(({ id }) => id === place?.column);
    if (!lifted || !place || !column) return '';
    const { label, cards } = column;
    return this.placeText()(lifted.card, label, place.index + 1, cards.length);
  });

  private readonly host =
    inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private readonly injector = inject(Injector);
  private refocusing = false;

  /** A press of a key, or of a screen reader. A real pointer drags instead. */
  protected toggle(event: MouseEvent, card: T): void {
    if (event.detail > 0) return;
    if (this.lifted()) this.drop();
    else this.lift(card);
  }

  protected step(event: Event, across: number, down: number): void {
    const lifted = this.lifted();
    const place = lifted && placeOf(this.columns(), lifted.card);
    if (!lifted || !place) return;
    event.preventDefault();
    const columns = this.columns();
    const direction = this.host.closest('[dir=rtl]') ? -1 : 1;
    const from = columns.findIndex(({ id }) => id === place.column);
    const to = columns.at(
      Math.max(0, Math.min(columns.length - 1, from + across * direction)),
    );
    if (!to) return;
    this.place(lifted.card, {
      column: to.id,
      index: Math.max(0, place.index + down),
    });
    this.refocus(lifted.card);
  }

  protected grab(event: PointerEvent, card: T): void {
    if (event.button !== 0) return;
    const element = (event.target as Element).closest('li');
    if (!element) return;
    const { left, top } = element.getBoundingClientRect();
    this.lift(card, { x: event.clientX - left, y: event.clientY - top });
    // The board keeps the pointer, because cards move around in the page.
    this.host.setPointerCapture?.(event.pointerId);
  }

  protected drag(event: PointerEvent): void {
    const lifted = this.lifted();
    if (!lifted?.grip) return;
    this.scrollAtEdge(event.clientX);
    const place = this.placeAt(event.clientX, event.clientY);
    if (place) this.place(lifted.card, place);
    const left = event.clientX - lifted.grip.x;
    const top = event.clientY - lifted.grip.y;
    afterNextRender(() => this.follow(left, top), { injector: this.injector });
  }

  /** Leaving the handle with Tab is letting go, too. */
  protected leave(): void {
    if (!this.lifted()?.grip && !this.refocusing) this.drop();
  }

  protected drop(): void {
    const lifted = this.lifted();
    if (!lifted) return;
    this.letGo();
    const { card, from } = lifted;
    const to = placeOf(this.columns(), card);
    if (!to || (to.column === from.column && to.index === from.index)) return;
    this.moved.emit({ card, from, to });
  }

  protected cancel(event: Event): void {
    const lifted = this.lifted();
    if (!lifted) return;
    // The key is used up: a dialog around the board stays open.
    event.preventDefault();
    this.putBack();
    this.refocus(lifted.card);
  }

  protected putBack(): void {
    const lifted = this.lifted();
    if (!lifted) return;
    this.columns.set(lifted.before);
    this.letGo();
  }

  private lift(card: T, grip?: { x: number; y: number }): void {
    const from = placeOf(this.columns(), card);
    if (!from || this.disabled()) return;
    this.lifted.set({ card, from, before: this.columns(), grip });
  }

  private letGo(): void {
    this.card()?.style.removeProperty('translate');
    this.lifted.set(null);
  }

  private place(card: T, to: KanbanPlace): void {
    const from = placeOf(this.columns(), card);
    if (from?.column === to.column && from.index === to.index) return;
    this.columns.set(moveCard(this.columns(), card, to));
  }

  private placeAt(x: number, y: number): KanbanPlace | null {
    const sections = [...this.host.querySelectorAll('section')];
    const at = sections.findIndex((section) => {
      const { left, right } = section.getBoundingClientRect();
      return x >= left && x <= right;
    });
    if (at < 0) return null;
    const others = [...sections[at].querySelectorAll('li:not(.lifted)')];
    const index = others.filter((card) => {
      const { top, height } = card.getBoundingClientRect();
      return top + height / 2 < y;
    }).length;
    return { column: this.columns()[at].id, index };
  }

  private scrollAtEdge(x: number): void {
    const { left, right } = this.host.getBoundingClientRect();
    if (x < left + EDGE) this.host.scrollLeft -= EDGE / 4;
    else if (x > right - EDGE) this.host.scrollLeft += EDGE / 4;
  }

  private follow(left: number, top: number): void {
    const card = this.card();
    if (!card) return;
    card.style.translate = 'none';
    const place = card.getBoundingClientRect();
    card.style.translate = `${left - place.left}px ${top - place.top}px`;
  }

  /** A card that changes columns is drawn anew, without the focus. */
  private refocus(card: T): void {
    this.refocusing = true;
    afterNextRender(
      () => {
        this.findHandle(card)?.focus();
        this.refocusing = false;
      },
      { injector: this.injector },
    );
  }

  private findHandle(card: T): HTMLElement | null {
    const place = placeOf(this.columns(), card);
    const at = this.columns().findIndex(({ id }) => id === place?.column);
    const row = `li:nth-of-type(${(place?.index ?? 0) + 1})`;
    return this.host.querySelector(
      `section:nth-of-type(${at + 1}) ${row} .handle`,
    );
  }

  private card(): HTMLElement | null {
    return this.host.querySelector('.lifted');
  }
}
