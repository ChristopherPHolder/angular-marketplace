import {
  Directive,
  ElementRef,
  Renderer2,
  booleanAttribute,
  computed,
  inject,
  input,
  output,
  signal,
} from '@angular/core';
import { Interactions } from '@marketplace/core/interactions/util';
import {
  CarouselControls,
  MovingChoice,
  movingACarousel,
} from '../moving-a-carousel';

const NONE: CarouselControls = {
  arrows: false,
  dots: false,
  thumbnails: false,
  autoplay: 0,
  pauseButton: false,
};

const CONTROLS: Readonly<Record<MovingChoice, CarouselControls>> = {
  // Dragging and the wheel are extras for a mouse. Everyone else has the arrows.
  drag: { ...NONE, arrows: true },
  wheel: { ...NONE, arrows: true },
  arrows: { ...NONE, arrows: true },
  dots: { ...NONE, dots: true },
  thumbnails: { ...NONE, thumbnails: true },
  automatic: { ...NONE, dots: true, autoplay: 6000, pauseButton: true },
};

/** Pixels before a press becomes a drag, and a drag moves on to the next slide. */
const DRAG_STARTS = 6;
const DRAG_COUNTS = 50;
/** One turn of the wheel sends many events, and a trackpad goes on after the fingers stop. */
const WHEEL_PAUSE = 450;

export type Move = 'previous' | 'next';

/**
 * For a carousel. Says which controls it should show, and turns dragging with a
 * mouse and the wheel into `moved`. Fingers scroll the slides as always.
 *
 * ```html
 * <ds-swiper
 *   #swiper
 *   interactionMoving
 *   #moving="interactionMoving"
 *   [arrows]="moving.controls().arrows"
 *   [dots]="moving.controls().dots"
 *   [autoplay]="moving.controls().autoplay"
 *   (moved)="$event === 'next' ? swiper.next() : swiper.previous()"
 * >
 * ```
 *
 * `ds-swiper` doesn't start moving for people who want less of it.
 */
@Directive({
  selector: '[interactionMoving]',
  exportAs: 'interactionMoving',
  host: {
    '[attr.data-dragging]': "dragging() ? '' : null",
    '[style.--drag]': "dragging() ? offset() + 'px' : null",
    '(pointerdown)': 'press($event)',
    '(pointermove)': 'drag($event)',
    '(pointerup)': 'letGo()',
    '(pointercancel)': 'cancel()',
    '(dragstart)': "choice() === 'drag' && $event.preventDefault()",
    '(wheel)': 'turn($event)',
  },
})
export class MovingCarousel {
  private readonly interactions = inject(Interactions);
  private readonly element = inject<ElementRef<HTMLElement>>(ElementRef);

  /** Overrules what the market chose, for this carousel only. */
  readonly interactionMoving = input<MovingChoice | ''>('');
  /** At an end, the wheel scrolls the page again instead of getting stuck. */
  readonly atStart = input(false, { transform: booleanAttribute });
  readonly atEnd = input(false, { transform: booleanAttribute });

  readonly moved = output<Move>();

  readonly choice = computed(
    () => this.interactionMoving() || this.interactions.choice(movingACarousel),
  );
  readonly controls = computed(() => CONTROLS[this.choice()]);

  protected readonly offset = signal(0);
  protected readonly dragging = signal(false);
  private from?: number;
  private hasDragged = false;
  private turnedAt = -Infinity;

  constructor() {
    // Letting go of a slide isn't a click on the link in it.
    inject(Renderer2).listen(
      this.element.nativeElement,
      'click',
      (event: MouseEvent) => {
        if (!this.hasDragged || !event.detail) return;
        event.preventDefault();
        event.stopPropagation();
      },
      { capture: true },
    );
  }

  protected press(event: PointerEvent): void {
    this.hasDragged = false;
    // The browser's own scrolling feels better than anything we'd do for a finger.
    if (this.choice() !== 'drag' || event.pointerType !== 'mouse') return;
    if (event.button === 0) this.from = event.clientX;
  }

  protected drag(event: PointerEvent): void {
    if (this.from === undefined) return;
    this.offset.set(event.clientX - this.from);
    if (this.dragging() || Math.abs(this.offset()) < DRAG_STARTS) return;
    this.dragging.set(true);
    this.hasDragged = true;
    // From here on it also counts when the mouse leaves the carousel.
    this.element.nativeElement.setPointerCapture?.(event.pointerId);
  }

  protected letGo(): void {
    const offset = this.offset();
    this.cancel();
    if (Math.abs(offset) < DRAG_COUNTS) return;
    this.moved.emit(
      offset < 0 === this.readsRightToLeft() ? 'previous' : 'next',
    );
  }

  protected cancel(): void {
    this.from = undefined;
    this.offset.set(0);
    this.dragging.set(false);
  }

  protected turn(event: WheelEvent): void {
    // With ctrl it zooms, and sideways the browser scrolls the slides itself.
    const isDown = Math.abs(event.deltaY) > Math.abs(event.deltaX);
    if (this.choice() !== 'wheel' || event.ctrlKey || !isDown) return;
    const move = event.deltaY > 0 ? 'next' : 'previous';
    if (move === 'next' ? this.atEnd() : this.atStart()) return;
    event.preventDefault();
    if (event.timeStamp - this.turnedAt < WHEEL_PAUSE) return;
    this.turnedAt = event.timeStamp;
    this.moved.emit(move);
  }

  private readsRightToLeft(): boolean {
    return getComputedStyle(this.element.nativeElement).direction === 'rtl';
  }
}
