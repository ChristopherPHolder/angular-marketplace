import {
  DestroyRef,
  Directive,
  ElementRef,
  afterRenderEffect,
  booleanAttribute,
  computed,
  inject,
  input,
  model,
  output,
  signal,
} from '@angular/core';
import { Rectangle } from '@marketplace/toolkit/geometry';
import { Canvas, Mark } from '../canvas/canvas';
import { Point } from '../canvas/view';

const ARROWS: Readonly<Record<string, readonly [number, number]>> = {
  ArrowLeft: [-1, 0],
  ArrowRight: [1, 0],
  ArrowUp: [0, -1],
  ArrowDown: [0, 1],
};
const LARGE_STEP = 10;

interface Drag {
  readonly from: Point;
  readonly pointer: Point;
}

/**
 * Something on a `ds-canvas` that people choose and move, by dragging it or
 * with the arrow keys. Works on HTML and on SVG:
 *
 * ```html
 * <g dsCanvasItem="Table 4" [(x)]="x" [(y)]="y" [selected]="…" (chosen)="…">
 * ```
 */
@Directive({
  selector: '[dsCanvasItem]',
  exportAs: 'dsCanvasItem',
  host: {
    role: 'button',
    tabindex: '0',
    '[attr.aria-label]': 'dsCanvasItem()',
    '[attr.aria-pressed]': 'selected()',
    '[style.position]': '"absolute"',
    '[style.inset]': '"0 auto auto 0"',
    '[style.translate]': 'x() + "px " + y() + "px"',
    '[style.cursor]': 'locked() ? "pointer" : drag() ? "grabbing" : "move"',
    '[style.touch-action]': '"none"',
    '[style.user-select]': '"none"',
    '[style.outline]': '"none"',
    '(pointerdown)': 'grab($event)',
    '(pointermove)': 'pull($event)',
    '(pointerup)': 'letGo()',
    '(pointercancel)': 'putBack()',
    '(keydown)': 'type($event)',
    '(focus)': 'enter()',
    '(blur)': 'isFocused.set(false)',
  },
})
export class CanvasItem {
  /** What it is, read out before what can be done with it. */
  readonly dsCanvasItem = input.required<string>();
  /** The top left corner, in units of the canvas. */
  readonly x = model.required<number>();
  readonly y = model.required<number>();
  /** It only stops at multiples of this. An arrow key goes this far. */
  readonly step = input(1);
  readonly selected = input(false, { transform: booleanAttribute });
  /** Can be chosen, but stays where it is. */
  readonly locked = input(false, { transform: booleanAttribute });

  readonly chosen = output<void>();
  /** Once, when it is let go somewhere else, or after a key. */
  readonly moved = output<Point>();

  private readonly canvas = inject(Canvas);
  private readonly host: HTMLElement | SVGElement =
    inject(ElementRef).nativeElement;
  protected readonly drag = signal<Drag | undefined>(undefined);
  protected readonly isFocused = signal(false);

  /** Of the content. An `<svg>` element can begin beside its own zero. */
  private readonly box = signal<Rectangle | undefined>(undefined);

  constructor() {
    const mark = computed((): Mark | undefined => {
      const box = this.box();
      const isMarked = this.isFocused() || this.selected();
      return box && isMarked
        ? {
            x: this.x() + box.x,
            y: this.y() + box.y,
            width: box.width,
            height: box.height,
            isFocused: this.isFocused(),
          }
        : undefined;
    });
    inject(DestroyRef).onDestroy(this.canvas.mark(mark));
    afterRenderEffect(() => {
      if (this.isFocused() || this.selected()) this.box.set(measure(this.host));
    });
  }

  protected grab(event: PointerEvent): void {
    if (event.defaultPrevented || event.button !== 0) return;
    // The canvas stays, and so does the focus unless we move it.
    event.preventDefault();
    this.host.focus({ preventScroll: true });
    this.chosen.emit();
    if (this.locked()) return;
    this.host.setPointerCapture?.(event.pointerId);
    this.drag.set({
      from: { x: this.x(), y: this.y() },
      pointer: this.canvas.pointAt(event),
    });
  }

  protected pull(event: PointerEvent): void {
    const drag = this.drag();
    if (!drag) return;
    const pointer = this.canvas.pointAt(event);
    this.place(
      drag.from.x + pointer.x - drag.pointer.x,
      drag.from.y + pointer.y - drag.pointer.y,
    );
  }

  protected letGo(): void {
    const drag = this.drag();
    this.drag.set(undefined);
    if (drag && (drag.from.x !== this.x() || drag.from.y !== this.y())) {
      this.moved.emit({ x: this.x(), y: this.y() });
    }
  }

  protected putBack(): void {
    const drag = this.drag();
    if (!drag) return;
    this.drag.set(undefined);
    this.x.set(drag.from.x);
    this.y.set(drag.from.y);
  }

  protected type(event: KeyboardEvent): void {
    if (event.target !== this.host) return;
    const arrow = ARROWS[event.key];
    if (event.key === 'Escape' && this.drag()) {
      this.putBack();
    } else if (event.key === 'Enter' || event.key === ' ') {
      this.chosen.emit();
    } else if (arrow && !this.locked()) {
      const step = this.step() * (event.shiftKey ? LARGE_STEP : 1);
      this.place(this.x() + arrow[0] * step, this.y() + arrow[1] * step);
      this.canvas.show({ x: this.x(), y: this.y() });
      this.moved.emit({ x: this.x(), y: this.y() });
    } else {
      return;
    }
    event.preventDefault();
  }

  protected enter(): void {
    const byKey = this.host.matches(':focus-visible');
    this.isFocused.set(byKey);
    // Browsers would scroll to it, but a canvas is pushed instead.
    if (byKey) this.canvas.show({ x: this.x(), y: this.y() });
  }

  private place(x: number, y: number): void {
    this.x.set(this.stop(x, this.canvas.width()));
    this.y.set(this.stop(y, this.canvas.height()));
  }

  private stop(at: number, end: number): number {
    const step = this.step();
    // 0.1 + 0.2 isn't 0.3, and people read these numbers.
    const stop = Number((Math.round(at / step) * step).toFixed(6));
    return Math.min(end, Math.max(0, stop));
  }
}

function measure(element: HTMLElement | SVGElement): Rectangle {
  // jsdom has no layout, so it has neither of them.
  const box = (element as Partial<SVGGraphicsElement>).getBBox?.();
  if (box) return { x: box.x, y: box.y, width: box.width, height: box.height };
  const { offsetWidth: width = 0, offsetHeight: height = 0 } =
    element as Partial<HTMLElement>;
  return { x: 0, y: 0, width, height };
}
