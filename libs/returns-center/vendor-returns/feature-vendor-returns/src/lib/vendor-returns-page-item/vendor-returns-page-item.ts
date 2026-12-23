import { Component, input } from '@angular/core';
import { Icon } from '@marketplace/design-system/icon';
import { Shipment } from '@marketplace/entities/shipment/model';
import { ShipmentTitlePipe } from '@marketplace/entities/shipment/ui';

/** Tells one of the deliveries from the others. */
@Component({
  selector: 'returns-center-vendor-returns-page-item',
  imports: [Icon, ShipmentTitlePipe],
  template: `<span class="mark"><ds-icon name="truck" [size]="20" /></span>
    <div>
      <strong>{{ shipment() | shipmentTitle }}</strong>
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
    strong {
      color: inherit;
      font-weight: 600;
    }
    small {
      display: flex;
      flex-wrap: wrap;
      column-gap: calc(var(--space) * 3);
      color: var(--color-text-muted);
    }
  `,
})
export class VendorReturnsPageItem {
  readonly shipment = input.required<Shipment>();
}
