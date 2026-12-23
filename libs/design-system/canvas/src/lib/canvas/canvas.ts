import {
  Component,
  DOCUMENT,
  ElementRef,
  Signal,
  afterRenderEffect,
  computed,
  inject,
  input,
  model,
  output,
  signal,
} from '@angular/core';
import { Icon } from '@marketplace/design-system/icon';
import { Rectangle, Size } from '@marketplace/toolkit/geometry';
import { UniqueIds } from '@marketplace/toolkit/ids';
import { CanvasGrips, Pull } from './canvas-grips';
import { Guide, Snapped, snapBox } from './snap';
import {
  Point,
  View,
  fitView,
  gridGap,
  keepInFrame,
  readView,
  reveal,
  toContent,
  zoomAround,
} from './view';

export interface CanvasLabels {
  readonly zoomIn: string;
  readonly zoomOut: string;
  /** On the button that shows everything. */
  readonly fit: string;
  /** On the corner that makes something larger. Only where something can be. */
  readonly resize?: string;
}

/** Around something that is chosen or has the focus, in units of the content. */
export interface Mark extends Rectangle {
  readonly isFocused: boolean;
  /** Somebody pulls at an edge or a corner. By how much is in units of the content. */
  readonly resize?: (pull: Pull) => void;
  readonly keepsRatio?: boolean;
}

const CLOSER = 1.25;
/** For an arrow key, and with Shift. In pixels. */
const STEP = 40;
const LARGE_STEP = 200;
/** A finger that moves less than this wanted to press. In pixels. */
const STILL = 4;
/** From here on something jumps to a line. In pixels. */
const REACH = 6;

const ARROWS: Readonly<Record<string, readonly [number, number]>> = {
  ArrowLeft: [1, 0],
  ArrowRight: [-1, 0],
  ArrowUp: [0, 1],
  ArrowDown: [0, -1],
};

/**
 * A surface with units of its own, such as meters, to push around and look at
 * closer. Put HTML or an `<svg>` of the same width and height in it:
 *
 * ```html
 * <ds-canvas label="Hall" [width]="40" [height]="25" [labels]="labels">
 *   <svg width="40" height="25">…</svg>
 * </ds-canvas>
 * ```
 *
 * Dragging, two fingers, the arrow keys and the wheel push it, the wheel only
 * after somebody went in, so the page still scrolls. Plus, minus, zero and the
 * wheel with Ctrl zoom. What handles `pointerdown` itself and prevents its
 * default isn't pushed, such as a `dsCanvasItem`.
 */
@Component({
  selector: 'ds-canvas',
  imports: [CanvasGrips, Icon],
  templateUrl: './canvas.html',
  styleUrl: './canvas.scss',
  host: { '[style.--canvas-zoom]': 'view().zoom' },
})
export class Canvas {
  readonly label = input.required<string>();
  /** Of the content, in its own units. */
  readonly width = input.required<number>();
  readonly height = input.required<number>();
  /** Pixels for each unit. Without it, everything is in view. */
  readonly zoom = model<number>();
  readonly minZoom = input<number>();
  readonly maxZoom = input<number>();
  /**
   * The zoom to start with stays between these two, so that words can be read.
   * Without it, all of the content is in view.
   */
  readonly readable = input<readonly [least: number, most: number]>();
  /** Between the lines behind the content, in its units. No lines without it. */
  readonly grid = input(0);
  /** Lines that things stop at while they are dragged. */
  readonly guides = input<readonly Guide[]>([]);
  readonly labels = input.required<CanvasLabels>();
  /** Says how the keys work, for people who can't see the canvas move. */
  readonly help = input<string>();

  /** Somebody pressed where nothing is, in units of the content. */
  readonly pressed = output<Point>();

  protected readonly helpId = inject(UniqueIds).next('ds-canvas');
  private readonly host: HTMLElement = inject(ElementRef).nativeElement;
  private readonly window = inject(DOCUMENT).defaultView;
  private readonly frame = signal<Size>({ width: 0, height: 0 });
  private readonly corner = signal<Point>({ x: 0, y: 0 });
  private readonly content = computed(() => ({
    width: this.width(),
    height: this.height(),
  }));

  readonly view = computed((): View => {
    const zoom = this.zoom();
    if (zoom !== undefined) return { zoom, ...this.corner() };
    const frame = this.frame();
    const readable = this.readable();
    if (!frame.width) return { zoom: 1, x: 0, y: 0 };
    return readable
      ? readView(frame, this.content(), readable)
      : fitView(frame, this.content());
  });
  protected readonly transform = computed(() => {
    const { zoom, x, y } = this.view();
    return `translate(${x}px, ${y}px) scale(${zoom})`;
  });
  protected readonly gap = computed(() =>
    gridGap(this.grid(), this.view().zoom),
  );

  private readonly allMarks = signal<readonly Signal<Mark | undefined>[]>([]);
  /** On the screen instead of in the content, where a thin line would grow. */
  protected readonly marks = computed(() => {
    const { zoom, x, y } = this.view();
    return this.allMarks().flatMap((read) => {
      const mark = read();
      return mark
        ? {
            isFocused: mark.isFocused,
            keepsRatio: mark.keepsRatio ?? false,
            resize: mark.resize,
            left: x + mark.x * zoom,
            top: y + mark.y * zoom,
            width: mark.width * zoom,
            height: mark.height * zoom,
          }
        : [];
    });
  });

  /** Where something stopped just now. */
  private readonly touched = signal<readonly Guide[]>([]);
  protected readonly lines = computed(() => {
    const { zoom, x, y } = this.view();
    return this.touched().map((guide) =>
      guide.x === undefined
        ? { isAcross: true, at: y + (guide.y ?? 0) * zoom }
        : { isAcross: false, at: x + guide.x * zoom },
    );
  });

  /** Fingers and mouse buttons that are down, by their id. */
  private readonly pointers = new Map<number, Point>();
  private pressedAt?: Point;

  constructor() {
    afterRenderEffect((onCleanup) => {
      const measure = () => {
        const { width, height } = this.host.getBoundingClientRect();
        this.frame.set({ width, height });
      };
      measure();
      if (!this.window?.ResizeObserver) return;
      const observer = new this.window.ResizeObserver(measure);
      observer.observe(this.host);
      onCleanup(() => observer.disconnect());
    });
  }

  /** Everything in view, also after the window changes. */
  fit(): void {
    this.zoom.set(undefined);
  }

  /** Draws a frame around something on the canvas. Gives back how to stop. */
  mark(mark: Signal<Mark | undefined>): () => void {
    this.allMarks.update((marks) => [...marks, mark]);
    return () =>
      this.allMarks.update((marks) => marks.filter((one) => one !== mark));
  }

  /** Where a box should stop. Shows the lines until `letGo`. */
  snap(box: Rectangle): Point {
    const { x, y, guides }: Snapped = snapBox(
      box,
      this.guides(),
      REACH / this.view().zoom,
    );
    this.touched.set(guides);
    return { x, y };
  }

  letGo(): void {
    this.touched.set([]);
  }

  /** Where something happened, in units of the content. */
  pointAt(event: MouseEvent): Point {
    return toContent(this.view(), this.inFrame(event));
  }

  /** Pushes the canvas so that a point of the content can be seen. */
  show(point: Point): void {
    if (!this.frame().width) return;
    const view = reveal(this.view(), this.frame(), point);
    if (view.x !== this.view().x || view.y !== this.view().y) this.look(view);
  }

  protected pullAt(mark: { resize?: (pull: Pull) => void }, pull: Pull): void {
    const { zoom } = this.view();
    mark.resize?.({
      ...pull,
      by: { x: pull.by.x / zoom, y: pull.by.y / zoom },
    });
  }

  protected zoomBy(factor: number, at?: Point): void {
    const { zoom } = this.view();
    const { width, height } = this.frame();
    const all = fitView(this.frame(), this.content()).zoom;
    const next = Math.min(
      this.maxZoom() ?? all * 20,
      Math.max(this.minZoom() ?? all / 4, zoom * factor),
    );
    this.look(
      zoomAround(this.view(), at ?? { x: width / 2, y: height / 2 }, next),
    );
  }

  protected roll(event: WheelEvent): void {
    if (event.ctrlKey || event.metaKey) {
      event.preventDefault();
      // A trackpad sends many small steps, a wheel few large ones.
      const steps = Math.max(-50, Math.min(50, event.deltaY));
      this.zoomBy(Math.exp(-steps / 100), this.inFrame(event));
    } else if (this.host.matches(':focus-within')) {
      event.preventDefault();
      this.push(-event.deltaX, -event.deltaY);
    }
  }

  protected press(event: PointerEvent): void {
    if (event.defaultPrevented || event.button > 1) return;
    const at = this.inFrame(event);
    this.pressedAt = this.pointers.size ? undefined : at;
    this.pointers.set(event.pointerId, at);
    (event.currentTarget as HTMLElement).setPointerCapture?.(event.pointerId);
  }

  protected drag(event: PointerEvent): void {
    const from = this.pointers.get(event.pointerId);
    if (!from) return;
    const to = this.inFrame(event);
    if (this.pressedAt && distance(this.pressedAt, to) < STILL) return;
    this.pressedAt = undefined;
    const other = [...this.pointers].find(([id]) => id !== event.pointerId);
    this.pointers.set(event.pointerId, to);
    if (other) {
      const [, still] = other;
      this.zoomBy(
        distance(still, to) / Math.max(distance(still, from), 1),
        middle(still, to),
      );
      // The point between two fingers goes half as far as one of them.
      this.push((to.x - from.x) / 2, (to.y - from.y) / 2);
    } else {
      this.push(to.x - from.x, to.y - from.y);
    }
  }

  protected release(event: PointerEvent): void {
    this.pointers.delete(event.pointerId);
    if (this.pressedAt && event.type === 'pointerup') {
      this.pressed.emit(this.pointAt(event));
    }
    this.pressedAt = undefined;
  }

  protected type(event: KeyboardEvent): void {
    if (event.defaultPrevented || event.ctrlKey || event.metaKey) return;
    if ((event.target as Element).closest('input, textarea, select')) return;
    const arrow = ARROWS[event.key];
    if (arrow && event.target === event.currentTarget) {
      const step = event.shiftKey ? LARGE_STEP : STEP;
      this.push(arrow[0] * step, arrow[1] * step);
    } else if (event.key === '+' || event.key === '=') {
      this.zoomBy(CLOSER);
    } else if (event.key === '-') {
      this.zoomBy(1 / CLOSER);
    } else if (event.key === '0') {
      this.fit();
    } else {
      return;
    }
    event.preventDefault();
  }

  protected readonly closer = CLOSER;

  private push(right: number, down: number): void {
    const { zoom, x, y } = this.view();
    this.look({ zoom, x: x + right, y: y + down });
  }

  private look(view: View): void {
    const { zoom, x, y } = keepInFrame(view, this.frame(), this.content());
    this.corner.set({ x, y });
    this.zoom.set(zoom);
  }

  private inFrame({ clientX, clientY }: MouseEvent): Point {
    const { left, top } = this.host.getBoundingClientRect();
    return { x: clientX - left, y: clientY - top };
  }
}

const distance = (a: Point, b: Point) => Math.hypot(a.x - b.x, a.y - b.y);
const middle = (a: Point, b: Point): Point => ({
  x: (a.x + b.x) / 2,
  y: (a.y + b.y) / 2,
});
