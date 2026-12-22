import { Component, inject } from '@angular/core';
import { ListRequest } from '@marketplace/core/api/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import {
  CardGrid,
  PageHeading,
  PageLayout,
  Slot,
} from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ListingMinimalCard } from '@marketplace/entities/listing/ui';
import { PricingStore } from '@marketplace/listing/pricing/data-access';

const REQUEST: ListRequest = { pageSize: 6 };

/** What things like this cost right now. */
@Component({
  selector: 'listing-price-guide-page',
  imports: [
    CardGrid,
    EmptyState,
    ErrorMessage,
    ListingMinimalCard,
    LoadingState,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './price-guide-page.html',
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.375rem / 1.3 var(--font-heading);
    }
    section {
      display: block;
      margin-block-start: calc(var(--space) * 8);
    }
    section h2 {
      margin-block-end: var(--space);
      font-size: 1.125rem;
    }
    section p {
      max-inline-size: 65ch;
      margin: 0;
      color: var(--color-text-muted);
    }
  `,
})
export class PriceGuidePage {
  private readonly store = inject(PricingStore);

  protected readonly list = this.store.list(() => REQUEST);

  constructor() {
    describePage(() => ({
      title: 'Price guide',
      description: 'What things like this cost right now.',
    }));
  }
}
