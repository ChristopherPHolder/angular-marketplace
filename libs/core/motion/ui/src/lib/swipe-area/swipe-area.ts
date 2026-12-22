import {
  DestroyRef,
  Directive,
  ElementRef,
  computed,
  inject,
  input,
  output,
} from '@angular/core';
import { Offset, swipeDirection } from './swipe-direction';

export type { Offset };
export type SwipeAxis = 'horizontal' | 'vertical' | 'both';

/**
 * Says when a finger or pen swipes over an element. The page still scrolls in
 * the other direction. Whatever swiping does also needs a button.
 *
 * ```html
 * <div coreSwipeArea (swipeLeft)="next()" (swipeRight)="previous()">
 * <div coreSwipeArea="vertical" (swipeDown)="close()">
 * ```
 */
@Directive({
  selector: '[coreSwipeArea]',
  host: {
    '[style.touch-action]': 'touchAction()',
    '(pointerdown)': 'start($event)',
  },
})
export class SwipeArea {
  readonly coreSwipeArea = input<SwipeAxis, SwipeAxis | ''>('horizontal', {
    transform: (axis) => axis || 'horizontal',
  });

  readonly swipeLeft = output();
  readonly swipeRight = output();
  readonly swipeUp = output();
  readonly swipeDown = output();
  /** How far the finger is from where it started, and zero once it lets go. */
  readonly swipeMove = output<Offset>();

  protected readonly touchAction = computed(
    () =>
      ({ horizontal: 'pan-y', vertical: 'pan-x', both: 'none' })[
        this.coreSwipeArea()
      ],
  );

  private readonly element =
    inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private swipe: AbortController | undefined;

  constructor() {
    inject(DestroyRef).onDestroy(() => this.swipe?.abort());
  }

  protected start(down: PointerEvent): void {
    // Dragging with a mouse selects text. A second finger means zooming.
    if (down.pointerType === 'mouse' || !down.isPrimary) return;
    this.swipe?.abort();
    this.swipe = new AbortController();
    const { signal } = this.swipe;
    // Listening only during a swipe keeps ordinary pointer movements free.
    const listen = (
      type: 'pointermove' | 'pointerup' | 'pointercancel',
      respond: (offset: Offset, event: PointerEvent) => void,
    ) =>
      this.element.addEventListener(
        type,
        (event) => {
          if (event.pointerId !== down.pointerId) return;
          respond(this.offset(down, event), event);
        },
        { signal },
      );

    listen('pointermove', (offset) => this.swipeMove.emit(offset));
    listen('pointercancel', () => this.end());
    listen('pointerup', (offset, up) => {
      this.end();
      this.tell(offset, up.timeStamp - down.timeStamp);
    });
  }

  private end(): void {
    this.swipe?.abort();
    this.swipeMove.emit({ x: 0, y: 0 });
  }

  private offset(from: PointerEvent, to: PointerEvent): Offset {
    const axis = this.coreSwipeArea();
    return {
      x: axis === 'vertical' ? 0 : to.clientX - from.clientX,
      y: axis === 'horizontal' ? 0 : to.clientY - from.clientY,
    };
  }

  private tell(offset: Offset, milliseconds: number): void {
    switch (swipeDirection(offset, milliseconds)) {
      case 'left':
        return this.swipeLeft.emit();
      case 'right':
        return this.swipeRight.emit();
      case 'up':
        return this.swipeUp.emit();
      case 'down':
        return this.swipeDown.emit();
    }
  }
}
