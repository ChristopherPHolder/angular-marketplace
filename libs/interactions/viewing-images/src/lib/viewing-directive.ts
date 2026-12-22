import {
  Directive,
  ElementRef,
  computed,
  inject,
  input,
  output,
  signal,
} from '@angular/core';
import { Interactions } from '@marketplace/core/interactions/util';
import {
  HOVER_SCALE,
  NO_ZOOM,
  ViewingChoice,
  Zoom,
  choiceFor,
  moveBy,
  viewingImages,
  zoomBy,
} from './viewing-images';

interface Finger {
  readonly x: number;
  readonly y: number;
}

const CLOSE_DISTANCE = 100;
const KEY_ZOOM = 1.5;
const KEY_STEP = 10;

/**
 * For the frame around a picture. It zooms by setting `--zoom`, `--zoom-x` and
 * `--zoom-y`, for the picture's `scale` and `transform-origin`, or for the
 * background of a magnifier. The frame should clip what sticks out.
 *
 * Give the frame `tabindex="0"`: + and − zoom, the arrows look around, Enter
 * opens and Escape closes, whatever the market chose.
 */
@Directive({
  selector: '[interactionViewing]',
  exportAs: 'interactionViewing',
  host: {
    '[attr.data-viewing]': 'choice()',
    '[attr.data-zoomed]': "zoom().scale > 1 ? '' : null",
    '[style.--zoom]': 'zoom().scale',
    '[style.--zoom-x]': "zoom().x + '%'",
    '[style.--zoom-y]': "zoom().y + '%'",
    '[style.--pulled]': "pulled() ? pulled() + 'px' : null",
    '[style.touch-action]': 'touchAction()',
    '(pointermove)': 'move($event)',
    '(pointerdown)': 'press($event)',
    '(pointerup)': 'letGo($event)',
    '(pointercancel)': 'cancel($event)',
    '(pointerleave)': 'leave($event)',
    '(wheel)': 'turn($event)',
    '(click)': 'click()',
    '(keydown)': 'keyDown($event)',
  },
})
export class ViewingDirective {
  private readonly interactions = inject(Interactions);
  private readonly frame = inject<ElementRef<HTMLElement>>(ElementRef);

  /** Overrules what the market chose, for this picture only. */
  readonly given = input<ViewingChoice | ''>('', {
    alias: 'interactionViewing',
  });
  readonly screen = input<'phone' | 'desktop'>('desktop');

  /** Show the picture on its own, as large as possible. */
  readonly opened = output();
  /** Close it again. */
  readonly closed = output();

  readonly choice = computed(() =>
    choiceFor(
      this.screen(),
      this.given() || this.interactions.choice(viewingImages),
    ),
  );
  readonly zoom = signal<Zoom>(NO_ZOOM);
  protected readonly pulled = signal(0);
  protected readonly touchAction = computed(() => {
    // Otherwise the browser zooms or scrolls the whole page.
    if (this.zoom().scale > 1) return 'none';
    if (this.choice() === 'pinch') return 'pan-x pan-y';
    return this.choice() === 'swipe-down-to-close' ? 'pan-x' : null;
  });

  private readonly fingers = new Map<number, Finger>();
  private start?: Finger;

  protected move(event: PointerEvent): void {
    if (event.pointerType === 'mouse') return this.follow(event);
    const before = this.fingers.get(event.pointerId);
    if (!before) return;
    const distance = this.distance();
    this.fingers.set(event.pointerId, { x: event.clientX, y: event.clientY });

    if (this.fingers.size === 2 && this.choice() === 'pinch') {
      if (distance) {
        this.zoom.update((zoom) => zoomBy(zoom, this.distance() / distance));
      }
    } else if (this.zoom().scale > 1) {
      // The picture follows the finger, so what we look at goes the other way.
      const { width, height } = this.size();
      this.zoom.update((zoom) =>
        moveBy(
          zoom,
          ((before.x - event.clientX) / width) * 100,
          ((before.y - event.clientY) / height) * 100,
        ),
      );
    } else if (this.choice() === 'swipe-down-to-close' && this.start) {
      this.pulled.set(Math.max(0, event.clientY - this.start.y));
    }
  }

  protected press(event: PointerEvent): void {
    if (event.pointerType === 'mouse') return;
    const finger = { x: event.clientX, y: event.clientY };
    this.fingers.set(event.pointerId, finger);
    this.start = this.fingers.size === 1 ? finger : undefined;
  }

  protected letGo(event: PointerEvent): void {
    const wasPulledAway = this.pulled() >= CLOSE_DISTANCE;
    this.cancel(event);
    if (wasPulledAway) this.closed.emit();
  }

  protected cancel({ pointerId }: PointerEvent): void {
    this.fingers.delete(pointerId);
    this.pulled.set(0);
  }

  protected leave({ pointerType }: PointerEvent): void {
    if (pointerType === 'mouse' && this.zoomsOnHover()) this.zoom.set(NO_ZOOM);
  }

  /** What a trackpad sends when two fingers pinch on it. */
  protected turn(event: WheelEvent): void {
    if (!event.ctrlKey) return;
    event.preventDefault();
    this.zoom.update((zoom) => zoomBy(zoom, Math.exp(-event.deltaY / 100)));
  }

  protected click(): void {
    if (this.choice() === 'lightbox') this.opened.emit();
  }

  protected keyDown(event: KeyboardEvent): void {
    const zoomed = this.zoom().scale > 1;
    const look = (x: number, y: number) => () =>
      this.zoom.update((zoom) => moveBy(zoom, x, y));
    const actions: Readonly<Record<string, (() => void) | false>> = {
      '+': () => this.zoom.update((zoom) => zoomBy(zoom, KEY_ZOOM)),
      '-': () => this.zoom.update((zoom) => zoomBy(zoom, 1 / KEY_ZOOM)),
      '0': () => this.zoom.set(NO_ZOOM),
      Enter: event.target === event.currentTarget && (() => this.opened.emit()),
      Escape: () => (zoomed ? this.zoom.set(NO_ZOOM) : this.closed.emit()),
      // Without zoom the arrows belong to the gallery.
      ArrowLeft: zoomed && look(-KEY_STEP, 0),
      ArrowRight: zoomed && look(KEY_STEP, 0),
      ArrowUp: zoomed && look(0, -KEY_STEP),
      ArrowDown: zoomed && look(0, KEY_STEP),
    };
    const action = actions[event.key];
    // With ctrl or cmd, + and - are the browser's own zoom.
    if (!action || event.ctrlKey || event.metaKey) return;
    event.preventDefault();
    action();
  }

  private follow({ clientX, clientY }: PointerEvent): void {
    if (!this.zoomsOnHover()) return;
    const { left, top, width, height } = this.size();
    const corner = { scale: HOVER_SCALE, x: 0, y: 0 };
    this.zoom.set(
      moveBy(
        corner,
        ((clientX - left) / width) * 100,
        ((clientY - top) / height) * 100,
      ),
    );
  }

  private zoomsOnHover(): boolean {
    return this.choice() === 'zoom-on-hover' || this.choice() === 'magnifier';
  }

  private distance(): number {
    const [one, other] = [...this.fingers.values()];
    return other ? Math.hypot(one.x - other.x, one.y - other.y) : 0;
  }

  private size(): DOMRect {
    return this.frame.nativeElement.getBoundingClientRect();
  }
}
