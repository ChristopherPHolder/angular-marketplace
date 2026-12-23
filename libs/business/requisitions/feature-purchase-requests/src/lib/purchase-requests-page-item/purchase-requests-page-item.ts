import { Component, input } from '@angular/core';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Icon } from '@marketplace/design-system/icon';
import { Link } from '@marketplace/design-system/link';
import { Requisition } from '@marketplace/entities/requisition/model';
import { RequisitionTitlePipe } from '@marketplace/entities/requisition/ui';

/** Tells one of the requisitions from the others. */
@Component({
  selector: 'business-purchase-requests-page-item',
  imports: [Icon, Link, MarketLink, RequisitionTitlePipe],
  template: `<span class="mark"><ds-icon name="receipt" [size]="20" /></span>
    <div>
      <a
        class="title"
        [coreMarketLink]="
          'business/requisitions/purchase-request/' + requisition().id
        "
        >{{ requisition() | requisitionTitle }}</a
      >
      <small>
        <span>{{ requisition().companyName }}</span>
        @if (requisition().listingId) {
          <a
            dsLink
            [coreMarketLink]="'listing/details/' + requisition().listingId"
            >{{ requisition().listingName }}</a
          >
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
export class PurchaseRequestsPageItem {
  readonly requisition = input.required<Requisition>();
}
