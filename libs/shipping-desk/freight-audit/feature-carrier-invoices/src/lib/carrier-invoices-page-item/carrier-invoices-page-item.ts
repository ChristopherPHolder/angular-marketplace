import { Component, input } from '@angular/core';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Icon } from '@marketplace/design-system/icon';
import { Invoice } from '@marketplace/entities/invoice/model';
import { InvoiceTitlePipe } from '@marketplace/entities/invoice/ui';

/** Tells one of the invoices from the others. */
@Component({
  selector: 'shipping-desk-carrier-invoices-page-item',
  imports: [Icon, InvoiceTitlePipe, MarketLink],
  template: `<span class="mark"><ds-icon name="receipt" [size]="20" /></span>
    <div>
      <a
        class="title"
        [coreMarketLink]="
          'shipping-desk/freight-audit/carrier-invoice-check/' + invoice().id
        "
        >{{ invoice() | invoiceTitle }}</a
      >
      <small>
        @if (invoice().orderId) {
          <span>{{ invoice().orderName }}</span>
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
export class CarrierInvoicesPageItem {
  readonly invoice = input.required<Invoice>();
}
