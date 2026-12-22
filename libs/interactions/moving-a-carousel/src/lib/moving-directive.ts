import {
  DOCUMENT,
  Directive,
  ElementRef,
  Renderer2,
  afterNextRender,
  booleanAttribute,
  computed,
  inject,
  input,
  output,
  signal,
} from '@angular/core';
import { Interactions } from '@marketplace/core/interactions/util';
import {
  controlsFor,
  movingACarousel,
  MovingChoice,
} from './moving-a-carousel';

/** Pixels before a press becomes a drag, and a drag moves on to the next slide. */
const DRAG_STARTS = 6;
const DRAG_COUNTS = 50;
/** One turn of the wheel sends many events, and a trackpad goes on after the fingers stop. */
const WHEEL_PAUSE = 450;

export type Move = 'previous' | 'next';

/**
 * For the part of a carousel that holds the slides. Tells the carousel which
 * controls to show, and turns dragging with a mouse and the wheel into `moved`.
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
export class MovingDirective {
  private readonly interactions = inject(Interactions);
  private readonly element = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly view = inject(DOCUMENT).defaultView;

  /** Overrules what the market chose, for this carousel only. */
  readonly given = input<MovingChoice | ''>('', { alias: 'interactionMoving' });
  /** At an end, the wheel scrolls the page again instead of getting stuck. */
  readonly atStart = input(false, { transform: booleanAttribute });
  readonly atEnd = input(false, { transform: booleanAttribute });

  readonly moved = output<Move>();

  private readonly wantsLessMotion = signal(false);
  protected readonly choice = computed(
    () => this.given() || this.interactions.choice(movingACarousel),
  );
  readonly controls = computed(() =>
    controlsFor(this.choice(), this.wantsLessMotion()),
  );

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
    afterNextRender(() => {
      const query = this.view?.matchMedia?.('(prefers-reduced-motion: reduce)');
      this.wantsLessMotion.set(query?.matches ?? false);
    });
  }

  protected press(event: PointerEvent): void {
    this.hasDragged = false;
    // Fingers scroll the slides themselves, which feels better than anything we'd do.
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
