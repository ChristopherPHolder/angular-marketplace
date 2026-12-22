import {
  Directive,
  ElementRef,
  Renderer2,
  computed,
  inject,
  input,
  output,
  signal,
} from '@angular/core';
import { Interactions } from '@marketplace/core/interactions/util';
import {
  SwipeAction,
  SwipingChoice,
  actionOf,
  buttonsFor,
  sideOf,
  swipingACard,
} from './swiping';

interface Start {
  readonly id: number;
  readonly x: number;
  readonly y: number;
  readonly time: number;
}

/**
 * Turns swiping sideways with a finger or pen into an action. While the finger
 * moves, `--swipe` is how far, so the card can follow it with
 * `translate: var(--swipe, 0)`. Show a button for each of `buttons()` too.
 */
@Directive({
  selector: '[interactionSwiping]',
  exportAs: 'interactionSwiping',
  host: {
    // The browser keeps scrolling up and down, and leaves sideways to us.
    '[style.touch-action]': "choice() === 'nothing' ? null : 'pan-y'",
    '[style.--swipe]': "offset() ? offset() + 'px' : null",
    '(pointerdown)': 'start($event)',
    '(pointermove)': 'move($event)',
    '(pointerup)': 'end($event)',
    '(pointercancel)': 'cancel()',
  },
})
export class SwipingDirective {
  private readonly interactions = inject(Interactions);
  private readonly element = inject<ElementRef<HTMLElement>>(ElementRef);

  /** Overrules what the market chose, for this card only. */
  readonly given = input<SwipingChoice | ''>('', {
    alias: 'interactionSwiping',
  });

  readonly swiped = output<SwipeAction>();

  readonly choice = computed(
    () => this.given() || this.interactions.choice(swipingACard),
  );
  readonly buttons = computed(() => buttonsFor(this.choice()));

  protected readonly offset = signal(0);
  private from?: Start;
  private hasSwiped = false;

  constructor() {
    // Before the card's link hears of it. Letting go of a card isn't a click on it.
    inject(Renderer2).listen(
      this.element.nativeElement,
      'click',
      (event: MouseEvent) => {
        // A click with the keyboard has no detail, and was meant.
        if (!this.hasSwiped || !event.detail) return;
        event.preventDefault();
        event.stopPropagation();
      },
      { capture: true },
    );
  }

  protected start(event: PointerEvent): void {
    this.hasSwiped = false;
    // Dragging with a mouse selects text and moves links. It has the buttons.
    if (event.pointerType === 'mouse' || this.choice() === 'nothing') return;
    if (this.from) return this.cancel(); // A second finger means zooming.
    this.from = {
      id: event.pointerId,
      x: event.clientX,
      y: event.clientY,
      time: event.timeStamp,
    };
  }

  protected move(event: PointerEvent): void {
    if (event.pointerId !== this.from?.id) return;
    this.offset.set(event.clientX - this.from.x);
  }

  protected end(event: PointerEvent): void {
    const from = this.from;
    if (event.pointerId !== from?.id) return;
    this.cancel();
    const side = sideOf(
      event.clientX - from.x,
      event.clientY - from.y,
      event.timeStamp - from.time,
    );
    const action =
      side && actionOf(this.choice(), side, this.readsRightToLeft());
    if (!action) return;
    this.hasSwiped = true;
    this.swiped.emit(action);
  }

  protected cancel(): void {
    this.from = undefined;
    this.offset.set(0);
  }

  private readsRightToLeft(): boolean {
    return getComputedStyle(this.element.nativeElement).direction === 'rtl';
  }
}
