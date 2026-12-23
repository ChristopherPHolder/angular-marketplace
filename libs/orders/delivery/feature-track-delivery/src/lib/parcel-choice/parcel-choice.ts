import { Component, computed, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { List, ListItem, ListItemLink } from '@marketplace/design-system/list';
import { Shipment } from '@marketplace/entities/shipment/model';
import { parcelNews } from '@marketplace/orders/delivery/util';

/** Several parcels, each with its own news. */
@Component({
  selector: 'orders-parcel-choice',
  imports: [DatePipe, List, ListItem, ListItemLink, MarketLink, TextPipe],
  template: `<ds-list>
    @for (one of entries(); track one.parcel.id) {
      <ds-list-item>
        <a
          dsListItemLink
          [coreMarketLink]="'orders/delivery/' + one.parcel.id"
          >{{
            one.heading | text: { day: one.parcel.expectedAt ?? '' | date }
          }}</a
        >
        <span slot="detail">{{
          'Order {number}, with {carrier}'
            | text
              : { number: one.parcel.orderName, carrier: one.parcel.carrier }
        }}</span>
      </ds-list-item>
    }
  </ds-list>`,
})
export class ParcelChoice {
  readonly parcels = input.required<readonly Shipment[]>();

  protected readonly entries = computed(() =>
    this.parcels().map((parcel) => ({
      parcel,
      heading: parcelNews(parcel).heading,
    })),
  );
}
