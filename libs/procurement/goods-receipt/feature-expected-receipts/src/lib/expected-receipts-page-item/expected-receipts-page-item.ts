import { Component, input } from '@angular/core';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Icon } from '@marketplace/design-system/icon';
import { Shipment } from '@marketplace/entities/shipment/model';
import { ShipmentTitlePipe } from '@marketplace/entities/shipment/ui';

/** Tells one of the deliveries from the others. */
@Component({
  selector: 'procurement-expected-receipts-page-item',
  imports: [Icon, MarketLink, ShipmentTitlePipe],
  template: `<span class="mark"><ds-icon name="truck" [size]="20" /></span>
    <div>
      <a
        class="title"
        [coreMarketLink]="
          'procurement/goods-receipt/goods-receipt/' + shipment().id
        "
        >{{ shipment() | shipmentTitle }}</a
      >
      <small>
        <span>{{ shipment().orderName }}</span>
        <span>{{ shipment().fromAddressName }}</span>
      </small>
    </div>`,
  styles: `
    :host {
      display: grid;
      grid-template-columns: auto 1fr;
      align-items: start;
      gap: calc(var(--space) * 3);
      text-align: start;
    }
    .mark {
      inline-size: 3rem;
      aspect-ratio: 1;
      border-radius: var(--radius);
      overflow: hidden;
    }
    .mark {
      display: grid;
      place-content: center;
      background: color-mix(in srgb, var(--color-primary) 12%, transparent);
      color: var(--color-primary);
    }
    .title {
      color: inherit;
      font-weight: 600;
    }
    small {
      display: flex;
      flex-wrap: wrap;
      column-gap: calc(var(--space) * 3);
      color: var(--color-text-muted);
    }
    small a {
      color: inherit;
    }
  `,
})
export class ExpectedReceiptsPageItem {
  readonly shipment = input.required<Shipment>();
}
