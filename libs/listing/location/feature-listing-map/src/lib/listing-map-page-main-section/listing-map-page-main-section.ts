import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { PlaceMap } from '@marketplace/core/maps/ui';
import { MapPlace } from '@marketplace/core/maps/util';
import { Listing } from '@marketplace/entities/listing/model';

/** The part of town, not the door: a circle instead of a pin. */
@Component({
  selector: 'listing-listing-map-page-main-section',
  imports: [PlaceMap, TextPipe],
  template: `<core-map
    [label]="'About where it is' | text"
    [places]="places()"
    [circle]="circle()"
  />`,
  styles: `
    core-map {
      display: block;
      block-size: min(65vh, 36rem);
    }
  `,
})
export class ListingMapPageMainSection {
  readonly listing = input.required<Listing>();

  protected readonly places = computed((): readonly MapPlace[] => {
    const { id, title, location } = this.listing();
    return [{ id, label: title, coordinates: location.coordinates }];
  });
  protected readonly circle = computed(() => ({
    center: this.listing().location.coordinates,
    radius: 800,
  }));
}
