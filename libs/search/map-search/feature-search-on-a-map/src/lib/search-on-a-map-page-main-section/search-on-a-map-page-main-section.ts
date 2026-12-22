import {
  Component,
  computed,
  inject,
  input,
  model,
  output,
} from '@angular/core';
import { MarketStore } from '@marketplace/core/configuration/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { PlaceMap } from '@marketplace/core/maps/ui';
import { MapPlace } from '@marketplace/core/maps/util';
import { Listing } from '@marketplace/entities/listing/model';
import { Bounds } from '@marketplace/toolkit/geometry';
import { formatMoney } from '@marketplace/toolkit/money';

/** The map, with the price on every pin. */
@Component({
  selector: 'search-search-on-a-map-page-main-section',
  imports: [PlaceMap, TextPipe],
  template: `<core-map
    [label]="'What there is, on a map' | text"
    [places]="places()"
    [(selected)]="selected"
    (areaChange)="areaChange.emit($event)"
  />`,
  styles: `
    core-map {
      display: block;
      block-size: min(70vh, 40rem);
    }
  `,
})
export class SearchOnAMapPageMainSection {
  private readonly market = inject(MarketStore);

  readonly listings = input.required<readonly Listing[]>();
  readonly selected = model<string | undefined>();
  readonly areaChange = output<Bounds>();

  protected readonly places = computed((): readonly MapPlace[] => {
    const { language } = this.market.configuration();
    return this.listings().map(({ id, title, price, location }) => ({
      id,
      label: title,
      coordinates: location.coordinates,
      text: formatMoney(price, language),
    }));
  });
}
