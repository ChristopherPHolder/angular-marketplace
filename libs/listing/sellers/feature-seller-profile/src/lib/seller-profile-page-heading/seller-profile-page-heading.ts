import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Icon } from '@marketplace/design-system/icon';
import { Image } from '@marketplace/design-system/image';
import { Seller } from '@marketplace/entities/seller/model';
import {
  SellerHighlight,
  SellerLabel,
  SellerTitlePipe,
} from '@marketplace/entities/seller/ui';

/** What it is, and what can be done about it. */
@Component({
  selector: 'listing-seller-profile-page-heading',
  imports: [
    Icon,
    Image,
    MarketLink,
    SellerHighlight,
    SellerLabel,
    SellerTitlePipe,
    TextPipe,
  ],
  templateUrl: './seller-profile-page-heading.html',
  styles: `
    :host {
      display: grid;
      justify-items: start;
      gap: calc(var(--space) * 3);
      container-type: inline-size;
    }
    .back {
      display: inline-flex;
      align-items: center;
      gap: calc(var(--space) * 2);
      min-block-size: 24px;
      color: var(--color-text-muted);
      font-size: 0.875rem;
    }
    .names,
    .actions {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: calc(var(--space) * 3);
    }
    .mark {
      flex: none;
      inline-size: 3.5rem;
      overflow: clip;
      border-radius: var(--radius);
    }
    h1 {
      margin: 0;
      font: 700 clamp(1.5rem, 6cqi, 2.25rem) / 1.2 var(--font-heading);
      overflow-wrap: anywhere;
      text-wrap: balance;
    }
    .actions {
      margin-block-start: calc(var(--space) * 2);
    }
  `,
})
export class SellerProfilePageHeading {
  readonly seller = input.required<Seller>();
}
