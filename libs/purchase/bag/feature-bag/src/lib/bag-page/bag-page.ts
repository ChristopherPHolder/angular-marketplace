import { Component, computed, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { ListingSkeleton } from '@marketplace/entities/listing/ui';
import { BagStore, bagItems } from '@marketplace/purchase/bag/data-access';
import { BagPageFigures } from '../bag-page-figures/bag-page-figures';
import { BagPageMainSection } from '../bag-page-main-section/bag-page-main-section';
import { BagPageRelatedSection } from '../bag-page-related-section/bag-page-related-section';

/** What you are about to buy. Prices can change until you pay. */
@Component({
  selector: 'purchase-bag-page',
  imports: [
    BagPageFigures,
    BagPageMainSection,
    BagPageRelatedSection,
    Button,
    EmptyState,
    ErrorMessage,
    ListingSkeleton,
    MarketLink,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './bag-page.html',
  styles: `
    .columns {
      display: grid;
      gap: calc(var(--space) * 8);
    }
    @media (width >= 60rem) {
      .columns {
        grid-template-columns: minmax(0, 1fr) 22rem;
      }
      aside {
        position: sticky;
        inset-block-start: calc(var(--space) * 4);
        align-self: start;
      }
    }
  `,
})
export class BagPage {
  protected readonly store = inject(BagStore);
  protected readonly listings = this.store.listings();
  protected readonly later = this.store.savedForLater();
  protected readonly items = computed(() =>
    bagItems(
      this.store.lines(),
      (this.listings.hasValue() ? this.listings.value() : undefined) ?? [],
    ),
  );

  constructor() {
    describePage(() => ({
      title: 'Bag',
      description:
        'What you are about to buy. Prices can change until you pay.',
    }));
  }
}
