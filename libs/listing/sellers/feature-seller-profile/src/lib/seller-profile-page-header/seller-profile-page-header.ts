import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Icon } from '@marketplace/design-system/icon';
import { Seller } from '@marketplace/entities/seller/model';
import { SellerHeader } from '@marketplace/entities/seller/ui';

/** What it is, with what can be done about it beside it. */
@Component({
  selector: 'listing-seller-profile-page-header',
  imports: [Icon, MarketLink, SellerHeader, TextPipe],
  template: `<a class="back" coreMarketLink="listing/sellers/seller-directory">
      <ds-icon name="arrow-left" [size]="16" />
      {{ 'Seller directory' | text }}
    </a>
    <div class="top">
      <entity-seller-header [seller]="seller()" />
      <div class="actions"><ng-content /></div>
    </div>`,
  styles: `
    .back {
      display: inline-flex;
      align-items: center;
      gap: calc(var(--space) * 2);
      margin: 0 0 calc(var(--space) * 4);
      color: var(--color-text-muted);
      font-size: 0.875rem;
    }
    .top,
    .actions {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: calc(var(--space) * 3);
    }
    .top {
      justify-content: space-between;
    }
    /* It measures itself, so it has no width of its own to give. */
    entity-seller-header {
      flex: 1 1 100%;
      min-inline-size: 0;
    }
  `,
})
export class SellerProfilePageHeader {
  readonly seller = input.required<Seller>();
}
