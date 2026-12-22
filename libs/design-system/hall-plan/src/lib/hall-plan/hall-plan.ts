import {
  Component,
  ElementRef,
  booleanAttribute,
  computed,
  inject,
  input,
  linkedSignal,
  model,
  output,
  signal,
  viewChild,
} from '@angular/core';
import { Canvas, CanvasLabels } from '@marketplace/design-system/canvas';
import {
  HallLandmark,
  HallPlan,
  HallPoint,
  LandmarkKind,
} from '@marketplace/toolkit/hall-plan';
import { UniqueIds } from '@marketplace/toolkit/ids';
import { HallLandmarkDrawing } from '../hall-landmark/hall-landmark';
import { HallPaint, PlaceColor } from '../hall-part/hall-paint';
import { HallPartDrawing } from '../hall-part/hall-part';
import {
  Direction,
  PlaceOnPlan,
  PlaceState,
  isOn,
  isRowOf,
  nextPlace,
  outlineOf,
  partsOn,
  placeAt,
  placesBetween,
  placesOnPlan,
} from '../places/places';

/** What one press takes: the seat, everything in its row, or the whole part. */
export type PlaceGrain = 'place' | 'row' | 'part';

/** Why a place wasn't taken. */
export type PlaceRefusal = 'taken' | 'full';

const ARROWS: Readonly<Record<string, Direction>> = {
  ArrowUp: 'up',
  ArrowDown: 'down',
  ArrowLeft: 'left',
  ArrowRight: 'right',
};
/** From here on, there is room to write the names of rows. Pixels for a meter. */
const READABLE = 22;

/**
 * A hall to look at, move around in and choose places from. The arrow keys go
 * from seat to seat, and Space or Enter takes one.
 *
 * ```html
 * <ds-hall-plan [plan]="hall" [states]="states" [colors]="prices" [(selected)]="mine" … />
 * ```
 *
 * All places that look the same are one shape, so a hall with thousands of them
 * stays quick. Only those that are selected or have the focus are elements.
 */
@Component({
  selector: 'ds-hall-plan',
  imports: [Canvas, HallPartDrawing, HallLandmarkDrawing],
  templateUrl: './hall-plan.html',
  styleUrl: './hall-plan.scss',
})
export class HallPlanView {
  readonly plan = input.required<HallPlan>();
  readonly label = input.required<string>();
  readonly labels = input.required<CanvasLabels>();
  /** Says how the keys work, for people who can't see the plan. */
  readonly help = input<string>();
  readonly floor = input<string>();
  readonly states = input<ReadonlyMap<string, PlaceState>>();
  readonly colors = input<readonly PlaceColor[]>([]);
  readonly dimmed = input<(placeId: string) => boolean>();
  /** What a place is called, and what else matters: "Row 8, seat 14, €42". */
  readonly textOf = input<(placeId: string) => string>((id) => id);
  readonly landmarkNames = input<Partial<Record<LandmarkKind, string>>>({});

  /** Only looks at it. */
  readonly readonly = input(false, { transform: booleanAttribute });
  /** Staff may also choose what is taken, to see or change it. */
  readonly choosesTaken = input(false, { transform: booleanAttribute });
  readonly grain = input<PlaceGrain>('place');
  /** At most so many. With 1, another one takes its place. */
  readonly most = input(Infinity);
  /** Dragging draws a frame around places instead of pushing the plan. */
  readonly framing = input(false, { transform: booleanAttribute });

  readonly selected = model<readonly string[]>([]);
  readonly zoom = model<number>();
  /** Somebody pressed a place, before `selected` changes. */
  readonly chosen = output<string>();
  readonly refused = output<PlaceRefusal>();

  private readonly canvas = viewChild.required(Canvas);
  private readonly list = viewChild.required<ElementRef<SVGSVGElement>>('list');
  private readonly prefix = inject(UniqueIds).next('ds-hall-place');

  protected readonly parts = computed(() => partsOn(this.plan(), this.floor()));
  protected readonly landmarks = computed(() =>
    this.plan().landmarks.filter((one) => isOn(one, this.floor())),
  );
  protected readonly paint = computed(
    (): HallPaint => ({
      colors: this.colors(),
      states: this.states(),
      dimmed: this.dimmed(),
    }),
  );
  private readonly places = computed(() =>
    placesOnPlan(this.plan(), this.floor()),
  );
  private readonly placeById = computed(
    () => new Map(this.places().map((place) => [place.id, place])),
  );

  /** Where the keyboard is. Gone when its floor or its part is. */
  protected readonly active = linkedSignal<
    readonly PlaceOnPlan[],
    PlaceOnPlan | undefined
  >({
    source: this.places,
    computation: (places, previous) =>
      places.find(({ id }) => id === previous?.value?.id),
  });
  protected readonly hasFocus = signal(false);
  private readonly pointed = signal<PlaceOnPlan | undefined>(undefined);
  protected readonly frame = signal<
    { readonly from: HallPoint; readonly to: HallPoint } | undefined
  >(undefined);

  protected readonly isReadable = computed(
    () => this.canvas().view().zoom >= READABLE,
  );
  /** What is said about the place under the pointer, or the one with the focus. */
  protected readonly hint = computed(() => {
    const place = this.pointed() ?? (this.hasFocus() ? this.active() : null);
    return place && this.textOf()(place.id);
  });
  protected readonly options = computed(() => {
    const selected = new Set(this.selected());
    const active = this.active();
    const chosen = this.selected().flatMap(
      (id) => this.placeById().get(id) ?? [],
    );
    return (
      active && !selected.has(active.id) ? [...chosen, active] : chosen
    ).map((place) => ({
      id: place.id,
      elementId: this.elementId(place.id),
      isSelected: selected.has(place.id),
      isArea: place.outline !== undefined,
      canChoose: this.canChoose(place),
      text: this.textOf()(place.id),
      path: outlineOf([place], 0.25),
      at: place,
    }));
  });
  protected readonly activeId = computed(() => {
    const active = this.active();
    return active && this.hasFocus() ? this.elementId(active.id) : null;
  });

  /** Brings a place into view, such as one from a list beside the plan. */
  show(placeId: string): void {
    const place = this.placeById().get(placeId);
    if (!place) return;
    this.active.set(place);
    this.canvas().show(place);
  }

  protected nameOf(landmark: HallLandmark): string {
    return this.landmarkNames()[landmark.kind] ?? '';
  }

  protected look(event: PointerEvent): void {
    const at = this.canvas().pointAt(event);
    const frame = this.frame();
    if (frame) this.frame.set({ from: frame.from, to: at });
    else if (event.pointerType !== 'touch') this.pointed.set(this.under(at));
  }

  protected leave(): void {
    this.pointed.set(undefined);
  }

  protected startFrame(event: PointerEvent): void {
    if (!this.framing() || this.readonly() || event.button !== 0) return;
    // Otherwise the canvas would be pushed.
    event.preventDefault();
    this.list().nativeElement.setPointerCapture?.(event.pointerId);
    const at = this.canvas().pointAt(event);
    this.frame.set({ from: at, to: at });
  }

  protected endFrame(event: PointerEvent): void {
    const frame = this.frame();
    if (!frame) return;
    this.frame.set(undefined);
    if (event.type === 'pointercancel') return;
    const framed = placesBetween(this.places(), frame.from, frame.to);
    if (framed.length) this.toggle(framed);
    else this.press(frame.from);
  }

  protected press(at: HallPoint): void {
    const place = this.under(at);
    if (!place) return;
    this.active.set(place);
    this.list().nativeElement.focus({ preventScroll: true });
    this.choose(place);
  }

  protected type(event: KeyboardEvent): void {
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    const active = this.active();
    const direction = ARROWS[event.key];
    if (direction && active) {
      this.go(nextPlace(this.places(), active, direction));
    } else if ((event.key === 'Home' || event.key === 'End') && active) {
      const row = this.places().filter((place) => isRowOf(place, active));
      this.go(event.key === 'Home' ? row[0] : row[row.length - 1]);
    } else if ((event.key === 'Enter' || event.key === ' ') && active) {
      this.choose(active);
    } else {
      return;
    }
    event.preventDefault();
  }

  protected enter(): void {
    this.hasFocus.set(true);
    if (this.active()) return;
    const [selected] = this.selected();
    const places = this.places();
    this.active.set(
      this.placeById().get(selected) ??
        places.find((place) => this.canChoose(place)) ??
        places[0],
    );
  }

  private go(place: PlaceOnPlan | undefined): void {
    if (!place) return;
    this.active.set(place);
    this.canvas().show(place);
  }

  private choose(place: PlaceOnPlan): void {
    this.chosen.emit(place.id);
    if (this.readonly()) return;
    const grain = this.grain();
    this.toggle(
      grain === 'place'
        ? [place]
        : this.places().filter((one) =>
            grain === 'row' ? isRowOf(one, place) : one.partId === place.partId,
          ),
    );
  }

  /** Takes all of them, or puts them back when all of them are taken already. */
  private toggle(places: readonly PlaceOnPlan[]): void {
    const selected = new Set(this.selected());
    const possible = places
      .filter((place) => this.canChoose(place) || selected.has(place.id))
      .map(({ id }) => id);
    if (!possible.length) {
      this.refused.emit('taken');
    } else if (possible.every((id) => selected.has(id))) {
      this.selected.set(this.selected().filter((id) => !possible.includes(id)));
    } else if (this.most() === 1) {
      this.selected.set([possible[0]]);
    } else {
      const all = [...new Set([...this.selected(), ...possible])];
      if (all.length > this.most()) this.refused.emit('full');
      else this.selected.set(all);
    }
  }

  private canChoose({ id, mark }: PlaceOnPlan): boolean {
    if (this.choosesTaken()) return true;
    return mark !== 'blocked' && (this.states()?.get(id) ?? 'open') === 'open';
  }

  private under(at: HallPoint): PlaceOnPlan | undefined {
    return placeAt(this.places(), at, this.canvas().view().zoom);
  }

  private elementId(placeId: string): string {
    return `${this.prefix}-${placeId.replaceAll(/[^\w-]/g, '_')}`;
  }
}
