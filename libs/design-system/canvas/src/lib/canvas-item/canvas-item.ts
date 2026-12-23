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
import { Pull } from '../canvas/canvas-grips';
import { resizeBox } from '../canvas/resize';
import { Point } from '../canvas/view';

const ARROWS: Readonly<Record<string, readonly [number, number]>> = {
  ArrowLeft: [-1, 0],
  ArrowRight: [1, 0],
  ArrowUp: [0, -1],
  ArrowDown: [0, 1],
};
const LARGE_STEP = 10;

/** How somebody chose something. */
export interface CanvasChoice {
  /** With Shift, Ctrl or ⌘, which means: together with what was chosen before. */
  readonly isTogether: boolean;
}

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
 *
 * With `[(width)]`, `[(height)]` and `resizable` it has grips to pull at once it
 * is chosen, and it stays inside of the canvas as a whole.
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
    '[style.inline-size.px]': 'width()',
    '[style.block-size.px]': 'height()',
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
  /** In units of the canvas. Without them it is as large as what is in it. */
  readonly width = model<number>();
  readonly height = model<number>();
  readonly resizable = input(false, { transform: booleanAttribute });
  /** Width divided by height, when that has to stay. */
  readonly ratio = input<number>();
  readonly minSize = input(1);
  /** It only stops at multiples of this. An arrow key goes this far. */
  readonly step = input(1);
  readonly selected = input(false, { transform: booleanAttribute });
  /** Can be chosen, but stays where it is. */
  readonly locked = input(false, { transform: booleanAttribute });

  readonly chosen = output<CanvasChoice>();
  /** Once, when it is let go somewhere else, or after a key. */
  readonly moved = output<Point>();
  /** Once, when a grip is let go. */
  readonly resized = output<Rectangle>();

  private readonly canvas = inject(Canvas);
  private readonly host: HTMLElement | SVGElement =
    inject(ElementRef).nativeElement;
  protected readonly drag = signal<Drag | undefined>(undefined);
  protected readonly isFocused = signal(false);

  /** Of the content. An `<svg>` element can begin beside its own zero. */
  private readonly box = signal<Rectangle | undefined>(undefined);

  constructor() {
    const mark = computed((): Mark | undefined => {
      const box = this.sized() ?? this.box();
      const isMarked = this.isFocused() || this.selected();
      return box && isMarked
        ? {
            x: this.x() + box.x,
            y: this.y() + box.y,
            width: box.width,
            height: box.height,
            isFocused: this.isFocused(),
            keepsRatio: Boolean(this.ratio()),
            ...(this.resizable() && this.selected() && { resize: this.resize }),
          }
        : undefined;
    });
    inject(DestroyRef).onDestroy(this.canvas.mark(mark));
    afterRenderEffect(() => {
      if (this.isFocused() || this.selected()) this.box.set(measure(this.host));
    });
  }

  /** Its own size, when it was given one. */
  private readonly sized = computed((): Rectangle | undefined => {
    const [width, height] = [this.width(), this.height()];
    return width === undefined || height === undefined
      ? undefined
      : { x: 0, y: 0, width, height };
  });
  private pulledFrom?: Rectangle;

  private readonly resize = ({ grip, by, phase }: Pull): void => {
    const size = this.sized();
    if (!size) return;
    const now = { ...size, x: this.x(), y: this.y() };
    if (phase === 'start') this.pulledFrom = now;
    const from = this.pulledFrom ?? now;
    if (phase === 'move') {
      const box = resizeBox(from, grip, by, {
        room: { width: this.canvas.width(), height: this.canvas.height() },
        least: this.minSize(),
        ratio: this.ratio(),
      });
      this.take(box);
    }
    if (phase === 'cancel') this.take(from);
    if (phase === 'end') this.resized.emit(now);
  };

  protected grab(event: PointerEvent): void {
    if (event.defaultPrevented || event.button !== 0) return;
    // The canvas stays, and so does the focus unless we move it.
    event.preventDefault();
    this.host.focus({ preventScroll: true });
    this.chosen.emit(choiceOf(event));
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
    const x = drag.from.x + pointer.x - drag.pointer.x;
    const y = drag.from.y + pointer.y - drag.pointer.y;
    const { width = 0, height = 0 } = this.sized() ?? this.box() ?? {};
    const at = this.canvas.snap({ x, y, width, height });
    this.place(at.x, at.y);
  }

  protected letGo(): void {
    const drag = this.drag();
    this.drag.set(undefined);
    this.canvas.letGo();
    if (drag && (drag.from.x !== this.x() || drag.from.y !== this.y())) {
      this.moved.emit({ x: this.x(), y: this.y() });
    }
  }

  protected putBack(): void {
    const drag = this.drag();
    if (!drag) return;
    this.drag.set(undefined);
    this.canvas.letGo();
    this.x.set(drag.from.x);
    this.y.set(drag.from.y);
  }

  protected type(event: KeyboardEvent): void {
    if (event.target !== this.host) return;
    const arrow = ARROWS[event.key];
    if (event.key === 'Escape' && this.drag()) {
      this.putBack();
    } else if (event.key === 'Enter' || event.key === ' ') {
      this.chosen.emit(choiceOf(event));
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
    // Something with a size stays inside. The rest only has to be found again.
    const { width = 0, height = 0 } = this.sized() ?? {};
    this.x.set(this.stop(x, this.canvas.width() - width));
    this.y.set(this.stop(y, this.canvas.height() - height));
  }

  private take({ x, y, width, height }: Rectangle): void {
    this.x.set(x);
    this.y.set(y);
    this.width.set(width);
    this.height.set(height);
  }

  private stop(at: number, end: number): number {
    const step = this.step();
    // 0.1 + 0.2 isn't 0.3, and people read these numbers.
    const stop = Number((Math.round(at / step) * step).toFixed(6));
    return Math.min(end, Math.max(0, stop));
  }
}

const choiceOf = ({
  shiftKey,
  ctrlKey,
  metaKey,
}: PointerEvent | KeyboardEvent): CanvasChoice => ({
  isTogether: shiftKey || ctrlKey || metaKey,
});

function measure(element: HTMLElement | SVGElement): Rectangle {
  // jsdom has no layout, so it has neither of them.
  const box = (element as Partial<SVGGraphicsElement>).getBBox?.();
  if (box) return { x: box.x, y: box.y, width: box.width, height: box.height };
  const { offsetWidth: width = 0, offsetHeight: height = 0 } =
    element as Partial<HTMLElement>;
  return { x: 0, y: 0, width, height };
}
