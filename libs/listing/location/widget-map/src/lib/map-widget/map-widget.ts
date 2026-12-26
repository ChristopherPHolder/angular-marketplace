import { Component, computed, inject, signal } from '@angular/core';
import { rowsIn } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { PlaceMap } from '@marketplace/core/maps/ui';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { LocationStore } from '@marketplace/listing/location/data-access';
import { MapOptions, readMapOptions } from '../map-options';
import { MapPoint } from '../map-point';

/** About where it is. The exact place is between buyer and seller. */
@Component({
  selector: 'listing-map-widget',
  imports: [PlaceMap, TextPipe, WidgetFrame],
  template: `
    <core-widget-frame
      [of]="listing"
      [heading]="label ? '' : options.title"
      [isMissing]="!listingId"
      [whenEmpty]="options.whenEmpty"
      failure="We couldn’t load this listing"
      like="picture"
    >
      <ng-template>
        <core-map
          [label]="options.title | text"
          [places]="places()"
          [circle]="around()"
          [(selected)]="selected"
        />
        @let place = places()[0];
        <p>
          <strong>{{ place.label }}</strong> {{ place.note }}
        </p>
      </ng-template>
    </core-widget-frame>
  `,
  styles: `
    :host {
      display: block;
    }
    core-map {
      display: block;
      block-size: 22rem;
    }
    p {
      margin: calc(var(--space) * 3) 0 0;
      color: var(--color-text-muted);
    }
    strong {
      color: var(--color-text);
    }
  `,
})
export class MapWidget {
  private readonly widget = injectWidget<MapOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(LocationStore);
  protected readonly listingId = this.widget.context['listingId'];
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
  protected readonly selected = signal<string | undefined>(undefined);
}
