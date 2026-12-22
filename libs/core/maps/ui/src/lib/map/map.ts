import {
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  computed,
  effect,
  inject,
  input,
  linkedSignal,
  model,
  output,
  signal,
  viewChild,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import {
  MAX_ZOOM,
  MapCircle,
  MapCluster,
  MapPlace,
  MapShape,
  MapSize,
  MapView,
  Offset,
  boundsOfView,
  clusterPlaces,
  isLine,
  offsetOf,
  pixelsPerMeter,
  placeAt,
  scaleOf,
  viewOf,
  zoomBy,
} from '@marketplace/core/maps/util';
import { Bounds } from '@marketplace/toolkit/geometry';
import {
  UnitSystem,
  convert,
  formatQuantity,
} from '@marketplace/toolkit/units';
import { Gesture } from './gesture';

/** What the server draws, until the browser knows how much room there is. */
const USUAL_SIZE: MapSize = { width: 640, height: 400 };
const NOWHERE: MapView = { center: { latitude: 20, longitude: 0 }, zoom: 1 };
const LONGEST_SCALE = 96;
/** Per arrow key, in pixels. */
const STEP = 80;

/**
 * Places on a map of our own. It draws the ground from `shapes`, so nobody
 * else learns who looks where. Show a list next to it: a map alone is hard to
 * use without a mouse.
 */
@Component({
  selector: 'core-map',
  imports: [TextPipe],
  templateUrl: './map.html',
  styleUrl: './map.scss',
})
export class PlaceMap {
  /** What the map shows. */
  readonly label = input.required<string>();
  readonly places = input<readonly MapPlace[]>([]);
  readonly shapes = input<readonly MapShape[]>([]);
  readonly circle = input<MapCircle>();
  readonly units = input<UnitSystem>('metric');
  /** Shows all places until somebody moves the map or the page sets it. */
  readonly view = model<MapView>();
  /** The id of a place. */
  readonly selected = model<string>();

  /** What can be seen, at the start and after every move: search or draw there. */
  readonly areaChange = output<Bounds>();

  private readonly texts = inject(Texts);
  private readonly surface =
    viewChild.required<ElementRef<HTMLElement>>('surface');
  private readonly gesture = new Gesture();
  private readonly size = signal(USUAL_SIZE);
  private readonly settled = computed(
    () =>
      this.view() ??
      viewOf(
        this.places().map(({ coordinates }) => coordinates),
        this.size(),
      ) ??
      NOWHERE,
  );
  /** Follows the fingers, while `view` waits until they let go. */
  private readonly current = linkedSignal(() => this.settled());

  protected readonly clusters = computed(() => {
    const { width, height } = this.size();
    return clusterPlaces(this.places(), this.current()).filter(
      ({ offset: { x, y } }) =>
        Math.abs(x) < width / 2 + 40 && Math.abs(y) < height / 2 + 40,
    );
  });
  protected readonly ground = computed(() =>
    this.shapes().map((shape) => ({
      kind: shape.kind,
      line: isLine(shape),
      path: this.pathOf(shape),
    })),
  );
  protected readonly round = computed(() => {
    const circle = this.circle();
    if (!circle) return undefined;
    const view = this.current();
    const { x, y } = offsetOf(circle.center, view);
    const around = { center: circle.center, zoom: view.zoom };
    return { x, y, radius: circle.radius * pixelsPerMeter(around) };
  });
  protected readonly scale = computed(() => {
    const view = this.current();
    const scale = scaleOf(view, LONGEST_SCALE, this.units());
    return {
      text: formatQuantity(scale, this.texts.language()),
      width: convert(scale, 'm').value * pixelsPerMeter(view),
    };
  });
  /** Places at the very same spot, such as flats in one house. */
  protected readonly stack = linkedSignal<MapView, readonly MapPlace[]>({
    source: this.current,
    computation: () => [],
  });

  constructor() {
    const destroyed = inject(DestroyRef);
    afterNextRender(() => {
      if (typeof ResizeObserver === 'undefined') return;
      const observer = new ResizeObserver(([{ contentRect }]) => {
        const { width, height } = contentRect;
        if (width && height) this.size.set({ width, height });
      });
      observer.observe(this.surface().nativeElement);
      destroyed.onDestroy(() => observer.disconnect());
    });
    effect(() =>
      this.areaChange.emit(boundsOfView(this.settled(), this.size())),
    );
  }

  protected open({ places }: MapCluster): void {
    if (places.length === 1) {
      this.selected.set(places[0].id);
      return;
    }
    const closer = viewOf(
      places.map(({ coordinates }) => coordinates),
      this.size(),
      { closest: MAX_ZOOM },
    );
    const helps = closer && clusterPlaces(places, closer).length > 1;
    if (helps) this.view.set(closer);
    else this.stack.set(places);
  }

  protected isSelected({ places }: MapCluster): boolean {
    return places.some(({ id }) => id === this.selected());
  }

  protected zoom(levels: number, around?: Offset): void {
    this.view.set(zoomBy(this.current(), levels, around));
  }

  protected press(event: PointerEvent): void {
    if (event.button === 0) {
      this.gesture.press(event.pointerId, this.offsetOf(event));
    }
  }

  protected drag(event: PointerEvent): void {
    if (!this.gesture.isActive) return;
    const { pointerId } = event;
    this.current.update((view) =>
      this.gesture.move(pointerId, this.offsetOf(event), view),
    );
    // Not before: a captured pointer never clicks a marker.
    if (this.gesture.isMoving) {
      this.surface().nativeElement.setPointerCapture?.(pointerId);
    }
  }

  protected release({ pointerId }: PointerEvent): void {
    if (!this.gesture.isActive) return;
    this.gesture.release(pointerId);
    if (this.gesture.isActive) return;
    if (this.gesture.isMoving) this.view.set(this.current());
    else this.current.set(this.settled());
  }

  /** Only with Ctrl or a pinch, or nobody could scroll past the map. */
  protected wheel(event: WheelEvent): void {
    if (!event.ctrlKey && !event.metaKey) return;
    event.preventDefault();
    const levels = Math.max(-1, Math.min(1, -event.deltaY / 100));
    this.zoom(levels, this.offsetOf(event));
  }

  protected steer(event: KeyboardEvent): void {
    const steps: Readonly<Record<string, Offset>> = {
      ArrowLeft: { x: -STEP, y: 0 },
      ArrowRight: { x: STEP, y: 0 },
      ArrowUp: { x: 0, y: -STEP },
      ArrowDown: { x: 0, y: STEP },
    };
    const step = steps[event.key];
    if (step) {
      const view = this.current();
      this.view.set({ ...view, center: placeAt(step, view) });
    } else if (event.key === '+' || event.key === '=') {
      this.zoom(1);
    } else if (event.key === '-') {
      this.zoom(-1);
    } else {
      return;
    }
    event.preventDefault();
  }

  /** From the center of the map, like everything on it. */
  private offsetOf({ clientX, clientY }: MouseEvent): Offset {
    const { left, top, width, height } =
      this.surface().nativeElement.getBoundingClientRect();
    return { x: clientX - left - width / 2, y: clientY - top - height / 2 };
  }

  private pathOf(shape: MapShape): string {
    const view = this.current();
    const points = shape.points.map((point) => {
      const { x, y } = offsetOf(point, view);
      return `${x.toFixed(1)} ${y.toFixed(1)}`;
    });
    if (!points.length) return '';
    return `M${points.join('L')}${isLine(shape) ? '' : 'Z'}`;
  }
}
