import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Link } from '@marketplace/design-system/link';
import { Requisition } from '@marketplace/entities/requisition/model';

/** What helps to decide, without what the page says anyway. */
@Component({
  selector: 'business-purchase-request-page-facts',
  imports: [Link, MarketLink, TextPipe],
  template: `<h2>{{ 'At a glance' | text }}</h2>
    @let shown = requisition();
    <dl>
      <div>
        <dt>{{ 'For' | text }}</dt>
        <dd>
          <span>{{ shown.companyName }}</span>
        </dd>
      </div>
      @if (shown.listingId) {
        <div>
          <dt>{{ 'Offer' | text }}</dt>
          <dd>
            <a dsLink [coreMarketLink]="'listing/details/' + shown.listingId">{{
              shown.listingName
            }}</a>
          </dd>
        </div>
      }
    </dl>`,
  styles: `
    :host {
      display: block;
    }
    :host(:not(:first-child)) {
      margin-block-start: calc(var(--space) * 6);
    }
    h2 {
      margin: 0 0 calc(var(--space) * 2);
      font: 600 1.125rem / 1.3 var(--font-heading);
    }
    dl {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(min(100%, 16rem), 1fr));
      column-gap: calc(var(--space) * 8);
      margin: 0;
    }
    div {
      display: flex;
      justify-content: space-between;
      gap: calc(var(--space) * 4);
      padding-block: calc(var(--space) * 2);
      border-block-end: 1px solid var(--color-border);
    }
    dt {
      color: var(--color-text-muted);
    }
    dd {
      min-inline-size: 0;
      margin: 0;
      overflow-wrap: anywhere;
      text-align: end;
    }
  `,
})
export class PurchaseRequestPageFacts {
  readonly requisition = input.required<Requisition>();
}
