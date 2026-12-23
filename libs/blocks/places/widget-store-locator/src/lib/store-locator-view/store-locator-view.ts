import {
  Component,
  ElementRef,
  computed,
  inject,
  input,
  output,
  signal,
  viewChild,
} from '@angular/core';
import { BlockHeading } from '@marketplace/blocks/parts/ui';
import {
  PlacesOpenNow,
  PlacesOpeningHours,
} from '@marketplace/blocks/places/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Maps } from '@marketplace/core/maps/data-access';
import { PlaceMap } from '@marketplace/core/maps/ui';
import { viewOf } from '@marketplace/core/maps/util';
import { Button } from '@marketplace/design-system/button';
import { Icon } from '@marketplace/design-system/icon';
import { Link } from '@marketplace/design-system/link';
import { Bounds, Coordinates } from '@marketplace/toolkit/geometry';
import { NearbyStore } from '../nearby-store';
import { StoreLocatorOptions } from '../store-locator-options';

@Component({
  selector: 'blocks-store-locator-view',
  imports: [
    BlockHeading,
    Button,
    Icon,
    Link,
    PlaceMap,
    PlacesOpenNow,
    PlacesOpeningHours,
    TextPipe,
  ],
  templateUrl: './store-locator-view.html',
  styleUrl: './store-locator-view.scss',
})
export class StoreLocatorView {
  readonly options = input.required<StoreLocatorOptions>();
  readonly stores = input.required<readonly NearbyStore[]>();
  readonly services = input.required<readonly string[]>();
  readonly service = input.required<string>();
  readonly from = input.required<
    { name: string; coordinates: Coordinates } | undefined
  >();
  readonly notFound = input.required<string>();
  readonly isRefused = input.required<boolean>();
  readonly looked = output<string>();
  readonly lookedHere = output<void>();
  readonly serviceChosen = output<string>();

  private readonly maps = inject(Maps);
  private readonly list = viewChild.required<ElementRef<HTMLElement>>('list');

  protected readonly selected = signal<string | undefined>(undefined);
  protected readonly area = signal<Bounds | undefined>(undefined);
  private readonly shapes = this.maps.shapes(this.area);
  protected readonly ground = computed(() =>
    this.shapes.hasValue() ? this.shapes.value() : [],
  );
  protected readonly places = computed(() =>
    this.stores().map(({ store }) => ({
      id: store.id,
      label: store.name,
      coordinates: store.coordinates,
    })),
  );
  /** Around the place somebody looked for, as far as the closest stores. Otherwise all of them. */
  protected readonly view = computed(() => {
    const from = this.from();
    if (!from) return undefined;
    const closest = this.stores()
      .slice(0, 3)
      .map(({ store }) => store.coordinates);
    return viewOf([from.coordinates, ...closest], { width: 340, height: 280 });
  });

  protected select(id: string | undefined): void {
    this.selected.set(id);
    const row = [...this.list().nativeElement.children].find(
      (one) => one.getAttribute('data-store') === id,
    );
    row?.scrollIntoView?.({ block: 'nearest' });
  }
}
