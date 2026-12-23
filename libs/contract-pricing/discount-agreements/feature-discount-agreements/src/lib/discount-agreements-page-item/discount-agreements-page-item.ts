import { Component, input } from '@angular/core';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Icon } from '@marketplace/design-system/icon';
import { Contract } from '@marketplace/entities/contract/model';
import { ContractTitlePipe } from '@marketplace/entities/contract/ui';

/** Tells one of the contracts from the others. */
@Component({
  selector: 'contract-pricing-discount-agreements-page-item',
  imports: [ContractTitlePipe, Icon, MarketLink],
  template: `<span class="mark"><ds-icon name="file" [size]="20" /></span>
    <div>
      <a
        class="title"
        [coreMarketLink]="
          'contract-pricing/discount-agreements/discount-agreement/' +
          contract().id
        "
        >{{ contract() | contractTitle }}</a
      >
      <small>
        <span>{{ contract().companyName }}</span>
        <span>{{ contract().ownerName }}</span>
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
export class DiscountAgreementsPageItem {
  readonly contract = input.required<Contract>();
}
