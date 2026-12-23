import { Component, input } from '@angular/core';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Icon } from '@marketplace/design-system/icon';
import { Address } from '@marketplace/entities/address/model';
import { AddressTitlePipe } from '@marketplace/entities/address/ui';

/** Tells one of the addresses from the others. */
@Component({
  selector: 'procurement-delivery-points-page-item',
  imports: [AddressTitlePipe, Icon, MarketLink],
  template: `<span class="mark"><ds-icon name="map-pin" [size]="20" /></span>
    <div>
      <a
        class="title"
        [coreMarketLink]="
          'procurement/delivery-points/delivery-point/' + address().id
        "
        >{{ address() | addressTitle }}</a
      >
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
  `,
})
export class DeliveryPointsPageItem {
  readonly address = input.required<Address>();
}
