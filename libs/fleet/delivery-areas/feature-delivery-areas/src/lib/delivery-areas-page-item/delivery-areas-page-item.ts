import { Component, input } from '@angular/core';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Icon } from '@marketplace/design-system/icon';
import { DeliveryArea } from '@marketplace/entities/delivery-area/model';
import { DeliveryAreaTitlePipe } from '@marketplace/entities/delivery-area/ui';

/** Tells one of the delivery areas from the others. */
@Component({
  selector: 'fleet-delivery-areas-page-item',
  imports: [DeliveryAreaTitlePipe, Icon, MarketLink],
  template: `<span class="mark"><ds-icon name="globe" [size]="20" /></span>
    <div>
      <a
        class="title"
        [coreMarketLink]="
          'fleet/delivery-areas/delivery-area/' + deliveryArea().id
        "
        >{{ deliveryArea() | deliveryAreaTitle }}</a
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
export class DeliveryAreasPageItem {
  readonly deliveryArea = input.required<DeliveryArea>();
}
