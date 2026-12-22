import { Component, computed, inject } from '@angular/core';
import { rowsIn } from '@marketplace/core/catalog/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LocationStore } from '@marketplace/listing/location/data-access';
import { MapCards } from '../map-cards/map-cards';
import { MapCompact } from '../map-compact/map-compact';
import { MapFull } from '../map-full/map-full';
import { MapListFirst } from '../map-list-first/map-list-first';
import { MapMapOnly } from '../map-map-only/map-map-only';
import { MapOptions, readMapOptions } from '../map-options';
import { MapPoint } from '../map-point';
import { MapSkeleton } from '../map-skeleton/map-skeleton';

/** About where it is. The exact place is between buyer and seller. */
@Component({
  selector: 'listing-map-widget',
  imports: [
    EmptyState,
    ErrorMessage,
    MapCards,
    MapCompact,
    MapFull,
    MapListFirst,
    MapMapOnly,
    MapSkeleton,
    TextPipe,
  ],
  templateUrl: './map-widget.html',
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.375rem / 1.3 var(--font-heading);
      text-wrap: balance;
    }
  `,
  host: { '[hidden]': `options.whenEmpty === 'hide' && (!listingId)` },
})
export class MapWidget {
  private readonly widget = injectWidget<MapOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(LocationStore);
  protected readonly listingId = this.widget.context['listingId'];
  protected readonly design = this.widget.design ?? 'full';
  protected readonly options = readMapOptions(this.widget.options);
  protected readonly listing = this.store.listing(() => this.listingId);
  protected readonly places = computed((): readonly MapPoint[] => {
    const listing = this.listing.hasValue() ? this.listing.value() : undefined;
    if (!listing) return [];
    const { id, location } = listing;
    return [
      {
        id,
        label: location.city,
        coordinates: location.coordinates,
        note:
          rowsIn(listing.attributes['around-here'])
            .map(
              ([name, distance]) =>
                name + (distance ? ' ' + distance + ' km' : ''),
            )
            .join(' · ') || listing.location.country,
      },
    ];
  });
  /** A circle instead of a pin, because sellers don’t want everybody at their door. */
  protected readonly around = computed(() => ({
    center: this.places()[0].coordinates,
    radius: this.options.radius,
  }));
}
