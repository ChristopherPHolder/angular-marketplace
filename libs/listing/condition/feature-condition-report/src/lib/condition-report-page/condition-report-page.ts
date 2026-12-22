import { Component, computed, inject } from '@angular/core';
import { ActionsMenu } from '@marketplace/core/actions/ui';
import { LoadFailure } from '@marketplace/core/errors/ui';
import {
  CardGrid,
  PageLayout,
  RecordHeading,
  Slot,
} from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectRouteId } from '@marketplace/core/navigation/data-access';
import { describePage } from '@marketplace/core/seo/data-access';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  listingPrice,
  listingTitle,
} from '@marketplace/entities/listing/model';
import {
  ListingLabel,
  ListingMinimalCard,
  ListingTitlePipe,
} from '@marketplace/entities/listing/ui';
import { PriceLabel } from '@marketplace/entities/price/ui';
import { ConditionStore } from '@marketplace/listing/condition/data-access';
import { ConditionReportPageFacts } from '../condition-report-page-facts/condition-report-page-facts';
import { ConditionReportPageMedia } from '../condition-report-page-media/condition-report-page-media';
import { ConditionReportPageStory } from '../condition-report-page-story/condition-report-page-story';

/** What our inspector saw, tested and measured. */
@Component({
  selector: 'listing-condition-report-page',
  imports: [
    ActionsMenu,
    CardGrid,
    ConditionReportPageFacts,
    ConditionReportPageMedia,
    ConditionReportPageStory,
    ListingLabel,
    ListingMinimalCard,
    ListingTitlePipe,
    LoadFailure,
    LoadingState,
    PageLayout,
    PriceLabel,
    RecordHeading,
    Slot,
    TextPipe,
  ],
  templateUrl: './condition-report-page.html',
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
    .amount {
      margin: 0;
      font: 600 1.5rem / 1.3 var(--font-heading);
    }
  `,
})
export class ConditionReportPage {
  private readonly store = inject(ConditionStore);

  protected readonly id = injectRouteId();
  protected readonly listing = this.store.one(this.id);
  private readonly around = this.store.list(() => ({ pageSize: 5 }));
  protected readonly others = computed(() =>
    this.around.hasValue()
      ? this.around.value().items.filter(({ id }) => id !== this.id())
      : [],
  );
  protected readonly price = computed(() => {
    return this.listing.hasValue()
      ? listingPrice(this.listing.value())
      : undefined;
  });

  constructor() {
    describePage(() => {
      const listing = this.listing.hasValue()
        ? this.listing.value()
        : undefined;
      return {
        title: listing ? listingTitle(listing) : 'Condition report',
        description: listing?.description,
        image: listing?.pictures[0]?.src,
      };
    });
  }
}
