import { Component, input } from '@angular/core';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Icon } from '@marketplace/design-system/icon';
import { Link } from '@marketplace/design-system/link';
import { Payout } from '@marketplace/entities/payout/model';
import { PayoutTitlePipe } from '@marketplace/entities/payout/ui';

/** Tells one of the payouts from the others. */
@Component({
  selector: 'quoting-sales-incentives-page-item',
  imports: [Icon, Link, MarketLink, PayoutTitlePipe],
  template: `<span class="mark"><ds-icon name="wallet" [size]="20" /></span>
    <div>
      <a
        class="title"
        [coreMarketLink]="'quoting/incentives/incentive-plan/' + payout().id"
        >{{ payout() | payoutTitle }}</a
      >
      <small>
        <a dsLink [coreMarketLink]="'listing/sellers/' + payout().sellerId">{{
          payout().sellerName
        }}</a>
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
export class SalesIncentivesPageItem {
  readonly payout = input.required<Payout>();
}
