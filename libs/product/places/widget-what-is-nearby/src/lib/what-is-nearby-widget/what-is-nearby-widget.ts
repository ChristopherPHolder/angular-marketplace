import { Component, computed, inject, signal } from '@angular/core';
import { rowsIn } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { PlaceMap } from '@marketplace/core/maps/ui';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { PlacesStore } from '@marketplace/product/places/data-access';
import {
  WhatIsNearbyOptions,
  readWhatIsNearbyOptions,
} from '../what-is-nearby-options';
import { WhatIsNearbyPoint } from '../what-is-nearby-point';

/** What is close to the place. */
@Component({
  selector: 'product-what-is-nearby-widget',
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
export class WhatIsNearbyWidget {
  private readonly widget = injectWidget<WhatIsNearbyOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(PlacesStore);
  protected readonly listingId = this.widget.context['listingId'];
  protected readonly options = readWhatIsNearbyOptions(this.widget.options);
  protected readonly listing = this.store.one(() => this.listingId);
  protected readonly places = computed((): readonly WhatIsNearbyPoint[] => {
    const listing = this.listing.hasValue() ? this.listing.value() : undefined;
    if (!listing) return [];
    const { id, location } = listing;
    return [
      {
        id,
        label: location.city,
        coordinates: location.coordinates,
        note:
          rowsIn(listing.attributes['nearby'])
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
