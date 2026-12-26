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
import { SwipeArea } from '@marketplace/core/motion/ui';
import { SwipeAction, SwipingChoice, swipingACard } from '../swiping-a-card';

type Side = 'left' | 'right';

const ACTIONS: Readonly<
  Record<SwipingChoice, Readonly<Record<Side, SwipeAction>> | undefined>
> = {
  nothing: undefined,
  'next-image': { left: 'next-image', right: 'previous-image' },
  'save-or-skip': { left: 'skip', right: 'save' },
  'show-actions': { left: 'show-actions', right: 'hide-actions' },
};

/** What a mouse, a keyboard and assistive tools need instead of swiping. */
const BUTTONS: Readonly<Record<SwipingChoice, readonly SwipeAction[]>> = {
  nothing: [],
  'next-image': ['previous-image', 'next-image'],
  'save-or-skip': ['skip', 'save'],
  'show-actions': ['show-actions'],
};

/**
 * Turns swiping a card sideways with a finger into an action. Meanwhile
 * `offset()` says how far the finger is, for whatever should follow it. Not
 * everyone can swipe, so show the `buttons()` for the same actions too:
 *
 * ```html
 * <article interactionSwiping #swiping="interactionSwiping" (swiped)="do($event)">
 *   <img … [style.translate.px]="swiping.offset()" />
 *   @for (action of swiping.buttons(); track action) {
 *     <button type="button" (click)="do(action)">…</button>
 *   }
 * </article>
 * ```
 */
@Directive({
  selector: '[interactionSwiping]',
  exportAs: 'interactionSwiping',
  hostDirectives: [SwipeArea],
  host: {
    // Without a choice, whatever is around the card can still be swiped. With
    // one, `undefined` leaves it to the area, and `null` would remove it.
    '[style.touch-action]': "choice() === 'nothing' ? 'auto' : undefined",
  },
})
export class Swiping {
  private readonly interactions = inject(Interactions);
  private readonly card =
    inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;

  /** Overrules what the market chose, for this card only. */
  readonly interactionSwiping = input<SwipingChoice | ''>('');

  readonly swiped = output<SwipeAction>();

  readonly choice = computed(
    () => this.interactionSwiping() || this.interactions.choice(swipingACard),
  );
  readonly buttons = computed(() => BUTTONS[this.choice()]);

  private readonly moved = signal(0);
  /** In pixels, and zero while nobody swipes. */
  readonly offset = this.moved.asReadonly();
  private hasSwiped = false;

  constructor() {
    const area = inject(SwipeArea, { self: true });
    area.swipeLeft.subscribe(() => this.swipe('left'));
    area.swipeRight.subscribe(() => this.swipe('right'));
    area.swipeMove.subscribe(({ x }) => {
      if (this.choice() !== 'nothing') this.moved.set(x);
    });

    const renderer = inject(Renderer2);
    renderer.listen(this.card, 'pointerdown', () => (this.hasSwiped = false));
    // Before the card's link hears of it. Letting go of a card isn't a click on it.
    renderer.listen(
      this.card,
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

  private swipe(side: Side): void {
    const choice = this.choice();
    // Images and hidden actions turn around with the reading direction, saving doesn't.
    const turns =
      choice !== 'save-or-skip' &&
      getComputedStyle(this.card).direction === 'rtl';
    const meant = turns ? (side === 'left' ? 'right' : 'left') : side;
    const action = ACTIONS[choice]?.[meant];
    if (!action) return;
    this.hasSwiped = true;
    this.swiped.emit(action);
  }
}
