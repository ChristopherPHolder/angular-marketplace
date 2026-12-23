import { Component, computed, inject, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Modules } from '@marketplace/core/modules/util';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Button } from '@marketplace/design-system/button';
import { Checkbox } from '@marketplace/design-system/checkbox';
import { Shipment } from '@marketplace/entities/shipment/model';
import { parcelNews } from '@marketplace/orders/delivery/util';

/** Where a parcel turns up nearly every time somebody misses it. */
const PLACES: readonly string[] = [
  'The neighbours, also those across the street',
  'Behind the bins, in the shed, under the stairs',
  'Somebody you live with already took it',
  'The mailbox, for a card from the driver',
];

/** For a parcel that isn't there: where to look first, then how to report it. */
@Component({
  selector: 'orders-parcel-help',
  imports: [Button, Checkbox, MarketLink, TextPipe],
  template: `@if (parcel().status === 'delivered') {
      <h2>{{ 'It says delivered, but it isn’t there?' | text }}</h2>
      <p>{{ 'Look here first. It turns up nearly every time.' | text }}</p>
      <ul>
        @for (place of places; track place) {
          <li>
            <ds-checkbox>{{ place | text }}</ds-checkbox>
          </li>
        }
      </ul>
    }
    @if (canClaim()) {
      <a
        dsButton
        variant="secondary"
        coreMarketLink="orders/claims/open-a-claim"
        [marketLinkParams]="{ orderId: parcel().orderId }"
        >{{ 'Report that it is missing' | text }}</a
      >
    }`,
  styles: `
    :host {
      display: block;
      margin-block-start: calc(var(--space) * 8);
    }
    h2 {
      margin: 0;
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
    ul {
      display: grid;
      gap: calc(var(--space) * 2);
      margin: 0 0 calc(var(--space) * 4);
      padding: 0;
      list-style: none;
    }
  `,
})
export class ParcelHelp {
  private readonly modules = inject(Modules);

  readonly parcel = input.required<Shipment>();

  protected readonly places = PLACES;
  protected readonly canClaim = computed(
    () =>
      parcelNews(this.parcel()).canClaim && this.modules.isOn('orders/claims'),
  );
}
