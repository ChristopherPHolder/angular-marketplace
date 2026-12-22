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
import { ViewingChoice, viewingImages } from '../viewing-images';
import { NO_ZOOM, Zoom, moveBy, zoomBy } from '../zoom';

interface Point {
  readonly x: number;
  readonly y: number;
}

const HOVER_SCALE = 2.5;
const CLOSE_DISTANCE = 100;
const KEY_ZOOM = 1.5;
const KEY_STEP = 10;

/**
 * For the frame around a picture, in the gallery and in the lightbox:
 *
 * ```html
 * <div interactionViewing tabindex="0" (opened)="lightbox.open()">
 *   <img interactionViewedPicture [src]="photo.large" />
 *   <span [interactionMagnifier]="photo.large"></span>
 * </div>
 * ```
 *
 * A mouse zooms by hovering or with the magnifier, and two fingers pinch
 * instead. The keyboard does everything whatever the market chose: + and −
 * zoom, the arrows look around, Enter opens and Escape closes.
 */
@Directive({
  selector: '[interactionViewing]',
  exportAs: 'interactionViewing',
  host: {
    '[attr.data-viewing]': 'choice()',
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
export class Viewing {
  private readonly interactions = inject(Interactions);
  private readonly frame = inject<ElementRef<HTMLElement>>(ElementRef);

  /** Overrules what the market chose, for this picture only. */
  readonly interactionViewing = input<ViewingChoice | ''>('');

  /** Show the picture on its own, as large as possible. */
  readonly opened = output();
  /** Close it again. */
  readonly closed = output();

  readonly choice = computed(
    () => this.interactionViewing() || this.interactions.choice(viewingImages),
  );
  /** Whether the magnifier shows, and not the picture itself grows. */
  readonly magnifies = signal(false);
  readonly zoom = signal<Zoom>(NO_ZOOM);
  /** The space of the picture in pixels, known once a mouse is over it. */
  readonly space = signal({ width: 0, height: 0 });
  /** How far somebody pulled the picture down, in pixels. */
  readonly pulled = signal(0);

  private readonly zoomsWithPointer = computed(() =>
    ['zoom-on-hover', 'magnifier', 'pinch'].includes(this.choice()),
  );
  protected readonly touchAction = computed(() => {
    // Otherwise the browser zooms or scrolls the whole page.
    if (this.zoom().scale > 1 && !this.magnifies()) return 'none';
    if (this.zoomsWithPointer()) return 'pan-x pan-y';
    return this.choice() === 'swipe-down-to-close' ? 'pan-x' : null;
  });

  private readonly fingers = new Map<number, Point>();
  private start?: Point;

  protected move(event: PointerEvent): void {
    if (event.pointerType === 'mouse') return this.follow(event);
    const before = this.fingers.get(event.pointerId);
    if (!before) return;
    const distance = this.distance();
    this.fingers.set(event.pointerId, { x: event.clientX, y: event.clientY });

    if (this.fingers.size === 2 && this.zoomsWithPointer()) {
      if (distance) this.change(this.distance() / distance);
    } else if (this.zoom().scale > 1) {
      // The picture follows the finger, so what we look at goes the other way.
      const { width, height } = this.size();
      this.look(
        ((before.x - event.clientX) / width) * 100,
        ((before.y - event.clientY) / height) * 100,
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
    if (pointerType === 'mouse' && this.zoomsWithPointer()) this.reset();
  }

  /** What a trackpad sends when two fingers pinch on it. */
  protected turn(event: WheelEvent): void {
    if (!event.ctrlKey) return;
    event.preventDefault();
    this.change(Math.exp(-event.deltaY / 100));
  }

  protected click(): void {
    if (!this.zoomsWithPointer()) this.opened.emit();
  }

  protected keyDown(event: KeyboardEvent): void {
    const isZoomed = this.zoom().scale > 1;
    const isOnFrame = event.target === event.currentTarget;
    const actions: Readonly<Record<string, (() => void) | false>> = {
      '+': () => this.change(KEY_ZOOM),
      '-': () => this.change(1 / KEY_ZOOM),
      '0': () => this.reset(),
      Enter: isOnFrame && (() => this.opened.emit()),
      Escape: () => (isZoomed ? this.reset() : this.closed.emit()),
      // Without zoom the arrows belong to the gallery.
      ArrowLeft: isZoomed && (() => this.look(-KEY_STEP, 0)),
      ArrowRight: isZoomed && (() => this.look(KEY_STEP, 0)),
      ArrowUp: isZoomed && (() => this.look(0, -KEY_STEP)),
      ArrowDown: isZoomed && (() => this.look(0, KEY_STEP)),
    };
    const action = actions[event.key];
    // With ctrl or cmd, + and - are the browser's own zoom.
    if (!action || event.ctrlKey || event.metaKey) return;
    event.preventDefault();
    action();
  }

  private follow({ clientX, clientY }: PointerEvent): void {
    if (!this.zoomsWithPointer()) return;
    const { left, top, width, height } = this.size();
    this.space.set({ width, height });
    this.magnifies.set(this.choice() === 'magnifier');
    this.zoom.set({ scale: HOVER_SCALE, x: 0, y: 0 });
    this.look(
      ((clientX - left) / width) * 100,
      ((clientY - top) / height) * 100,
    );
  }

  private change(factor: number): void {
    this.magnifies.set(false);
    this.zoom.update((zoom) => zoomBy(zoom, factor));
  }

  private look(x: number, y: number): void {
    this.zoom.update((zoom) => moveBy(zoom, x, y));
  }

  private reset(): void {
    this.magnifies.set(false);
    this.zoom.set(NO_ZOOM);
  }

  private distance(): number {
    const [one, other] = [...this.fingers.values()];
    return other ? Math.hypot(one.x - other.x, one.y - other.y) : 0;
  }

  private size(): DOMRect {
    return this.frame.nativeElement.getBoundingClientRect();
  }
}
