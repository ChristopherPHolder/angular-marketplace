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

export interface DragListMove<T> {
  readonly item: T;
  readonly from: number;
  readonly to: number;
}

interface Lifted<T> {
  readonly item: T;
  readonly from: number;
  /** To go back to when someone changes their mind. */
  readonly before: readonly T[];
  /** Where the pointer holds it, from its top. Missing when a keyboard does. */
  readonly grip?: number;
}

/**
 * A list to put in order. Drag an item by its handle, or press Space on the
 * handle, move it with the arrow keys and press Space again. Escape puts it back.
 *
 * What an item shows comes in an `<ng-template let-item let-index="index">`.
 */
@Component({
  selector: 'ds-drag-list',
  imports: [Icon, NgTemplateOutlet],
  templateUrl: './drag-list.html',
  styleUrl: './drag-list.scss',
  host: {
    '(pointermove)': 'drag($event)',
    '(pointerup)': 'drop()',
    '(pointercancel)': 'putBack()',
    '(keydown.escape)': 'cancel($event)',
  },
})
export class DragList<T> {
  readonly items = model.required<readonly T[]>();
  readonly label = input.required<string>();
  /** Names the handle of an item, such as "Move front photo". */
  readonly handleLabel = input.required<(item: T) => string>();
  /** Read out while an item moves, such as "Front photo, 2 of 5". */
  readonly placeText =
    input.required<(item: T, place: number, total: number) => string>();
  /** How to use the handle with a keyboard, read out after its name. */
  readonly help = input<string>();
  readonly disabled = input(false);

  /** Once, when an item is let go somewhere else. */
  readonly moved = output<DragListMove<T>>();

  protected readonly content =
    contentChild.required<TemplateRef<{ $implicit: T; index: number }>>(
      TemplateRef,
    );
  protected readonly helpId = inject(UniqueIds).next('ds-drag-list');
  protected readonly lifted = signal<Lifted<T> | null>(null);
  protected readonly announcement = computed(() => {
    const lifted = this.lifted();
    if (!lifted) return '';
    const place = this.items().indexOf(lifted.item) + 1;
    return this.placeText()(lifted.item, place, this.items().length);
  });

  private readonly host =
    inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private readonly injector = inject(Injector);
  private refocusing = false;

  /** A press of a key, or of a screen reader. A real pointer drags instead. */
  protected toggle(event: MouseEvent, item: T): void {
    if (event.detail > 0) return;
    if (this.lifted()) this.drop();
    else this.lift(item);
  }

  protected step(event: Event, by: 1 | -1): void {
    const lifted = this.lifted();
    if (!lifted) return;
    event.preventDefault();
    this.place(lifted.item, this.items().indexOf(lifted.item) + by);
    this.refocus(lifted.item);
  }

  protected grab(event: PointerEvent, item: T): void {
    if (event.button !== 0 || this.disabled()) return;
    const row = (event.target as Element).closest('li');
    if (!row) return;
    this.lift(item, event.clientY - row.getBoundingClientRect().top);
    // The list keeps the pointer, because rows move around in the page.
    this.host.setPointerCapture?.(event.pointerId);
  }

  protected drag(event: PointerEvent): void {
    const lifted = this.lifted();
    if (lifted?.grip === undefined) return;
    const others = [
      ...this.host.querySelectorAll<HTMLElement>('li:not(.lifted)'),
    ];
    const above = others.filter((row) => middleOf(row) < event.clientY);
    this.place(lifted.item, above.length);
    const top = event.clientY - lifted.grip;
    afterNextRender(() => this.follow(top), { injector: this.injector });
  }

  /** Leaving the handle with Tab is letting go, too. */
  protected leave(): void {
    if (this.lifted()?.grip === undefined && !this.refocusing) this.drop();
  }

  protected drop(): void {
    const lifted = this.lifted();
    if (!lifted) return;
    this.letGo();
    const to = this.items().indexOf(lifted.item);
    if (to === lifted.from) return;
    this.moved.emit({ item: lifted.item, from: lifted.from, to });
  }

  protected cancel(event: Event): void {
    const lifted = this.lifted();
    if (!lifted) return;
    // The key is used up: a dialog around the list stays open.
    event.preventDefault();
    this.putBack();
    this.refocus(lifted.item);
  }

  protected putBack(): void {
    const lifted = this.lifted();
    if (!lifted) return;
    this.items.set(lifted.before);
    this.letGo();
  }

  private lift(item: T, grip?: number): void {
    if (this.disabled()) return;
    const before = this.items();
    this.lifted.set({ item, from: before.indexOf(item), before, grip });
  }

  private letGo(): void {
    this.row()?.style.removeProperty('translate');
    this.lifted.set(null);
  }

  private place(item: T, to: number): void {
    const items = this.items().filter((other) => other !== item);
    const index = Math.max(0, Math.min(items.length, to));
    if (this.items()[index] === item) return;
    this.items.set(items.toSpliced(index, 0, item));
  }

  private follow(top: number): void {
    const row = this.row();
    if (!row) return;
    row.style.translate = 'none';
    row.style.translate = `0 ${top - row.getBoundingClientRect().top}px`;
  }

  /** A row that moves in the page loses the focus. */
  private refocus(item: T): void {
    this.refocusing = true;
    afterNextRender(
      () => {
        const row =
          this.host.querySelectorAll('li')[this.items().indexOf(item)];
        row?.querySelector('button')?.focus();
        this.refocusing = false;
      },
      { injector: this.injector },
    );
  }

  private row(): HTMLElement | null {
    return this.host.querySelector('.lifted');
  }
}

function middleOf(row: HTMLElement): number {
  const { top, height } = row.getBoundingClientRect();
  return top + height / 2;
}
