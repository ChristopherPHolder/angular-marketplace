import { Service, computed, signal } from '@angular/core';
import { EditedValue } from '@marketplace/core/editor/util';
import { PriceZone, VenueEvent } from '@marketplace/entities/venue-event/model';
import {
  EMPTY_HALL,
  HallPlan,
  groupFinder,
  moveToGroup,
  placesOf,
} from '@marketplace/toolkit/hall-plan';
import {
  placesWithoutPrice,
  zoneNumbers,
} from '@marketplace/venues/events/util';
import {
  newZone,
  scalePrices,
  zoneProblems,
} from '@marketplace/venues/price-plans/util';

/**
 * The prices of an event while somebody works on them, and what they bring.
 * An editor provides its own.
 */
@Service({ autoProvided: false })
export class PriceDraft {
  private readonly edited = new EditedValue<readonly PriceZone[]>([]);
  private readonly hall = signal(EMPTY_HALL);
  private readonly event = signal<VenueEvent | undefined>(undefined);

  readonly plan = this.hall.asReadonly();
  readonly zones = this.edited.value;
  readonly isChanged = this.edited.isChanged;
  readonly canUndo = this.edited.canUndo;
  readonly canRedo = this.edited.canRedo;

  readonly numbers = computed(() => {
    const { unavailable = [], left = [] } = this.event() ?? {};
    return zoneNumbers(this.hall(), { zones: this.zones(), unavailable, left });
  });
  /** What a sold out house brings, all at the full price. */
  readonly full = computed(() =>
    this.numbers().reduce((sum, { full }) => sum + full, 0),
  );
  readonly withoutPrice = computed(() =>
    placesWithoutPrice(this.hall(), { zones: this.zones() }),
  );
  readonly problems = computed(() => zoneProblems(this.zones()));
  readonly canSave = computed(
    () =>
      this.isChanged() && !this.problems().some(({ isSerious }) => isSerious),
  );

  start(event: VenueEvent, plan: HallPlan): void {
    this.event.set(event);
    this.hall.set(plan);
    this.edited.start(event.zones);
  }

  /** @returns its id */
  add(name: string, price: PriceZone['price'], places: readonly string[] = []) {
    const zone = newZone(this.zones(), name, price);
    this.edited.edit((zones) =>
      moveToGroup(this.hall(), [...zones, zone], zone.id, places),
    );
    return zone.id;
  }

  change(id: string, changes: Partial<PriceZone>, typedAt?: number): void {
    this.edited.edit(
      (zones) =>
        zones.map((zone) => (zone.id === id ? { ...zone, ...changes } : zone)),
      typedAt,
    );
  }

  remove(id: string): void {
    this.edited.edit((zones) => zones.filter((zone) => zone.id !== id));
  }

  /** Without an id, nobody can buy these places. */
  give(places: readonly string[], id?: string): void {
    this.edited.edit((zones) => moveToGroup(this.hall(), zones, id, places));
  }

  scale(percent: number): void {
    this.edited.edit((zones) => scalePrices(zones, percent));
  }

  /** Those of another evening, or some to start from. */
  replace(zones: readonly PriceZone[]): void {
    this.edited.edit(() => zones);
  }

  /** Every place with this price, or without any. */
  placesOf(id?: string): readonly string[] {
    const zoneOf = groupFinder(this.zones());
    const seats = placesOf(this.hall())
      .filter((place) => place.mark !== 'blocked')
      .map((place) => place.id);
    const areas = this.hall()
      .parts.filter(({ kind }) => kind === 'standing')
      .map((part) => part.id);
    return [...seats, ...areas].filter((place) => zoneOf(place)?.id === id);
  }

  undo(): void {
    this.edited.undo();
  }

  redo(): void {
    this.edited.redo();
  }

  markSaved(): void {
    this.edited.markSaved();
  }
}
