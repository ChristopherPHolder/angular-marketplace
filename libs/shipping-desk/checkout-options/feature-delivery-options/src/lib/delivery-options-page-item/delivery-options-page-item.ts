import { Component, input } from '@angular/core';
import { Icon } from '@marketplace/design-system/icon';
import { Carrier } from '@marketplace/entities/carrier/model';
import { CarrierTitlePipe } from '@marketplace/entities/carrier/ui';

/** Tells one of the carriers from the others. */
@Component({
  selector: 'shipping-desk-delivery-options-page-item',
  imports: [CarrierTitlePipe, Icon],
  template: `<span class="mark"><ds-icon name="truck" [size]="20" /></span>
    <div>
      <strong>{{ carrier() | carrierTitle }}</strong>
      <small>
        @if (carrier().addressId) {
          <span>{{ carrier().addressName }}</span>
        }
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
export class DeliveryOptionsPageItem {
  readonly carrier = input.required<Carrier>();
}
