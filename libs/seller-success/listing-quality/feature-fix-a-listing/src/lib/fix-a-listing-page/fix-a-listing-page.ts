import { Component, inject } from '@angular/core';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectRouteId } from '@marketplace/core/navigation/data-access';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ListingQualityStore } from '@marketplace/seller-success/listing-quality/data-access';
import { STEPS } from '../fix-a-listing-steps';
import { listingAnswers, listingChangesFrom } from '../listing-answers';

/** Improve title, pictures and details. */
@Component({
  selector: 'seller-success-fix-a-listing-page',
  imports: [
    Alert,
    FormFlowView,
    LoadFailure,
    LoadingState,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './fix-a-listing-page.html',
  styles: `
    ds-loading-state {
      display: block;
      max-inline-size: 42rem;
    }
    ds-alert {
      margin-block-end: calc(var(--space) * 4);
    }
  `,
})
export class FixAListingPage {
  private readonly store = inject(ListingQualityStore);

  protected readonly id = injectRouteId();

  protected readonly listing = this.store.one(this.id);
  protected readonly flow = injectFormFlow(
    'seller-success/listing-quality/fix-a-listing',
    STEPS,
    {
      start: () =>
        this.listing.hasValue() ? listingAnswers(this.listing.value()) : {},
    },
  );

  constructor() {
    describePage(() => ({
      title: 'Fix a listing',
      description: 'Improve title, pictures and details.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(async () => {
      const changes = listingChangesFrom(
        this.flow.answers(),
        this.listing.value()?.price.currency ?? 'EUR',
      );
      this.listing.set(await this.store.change(this.id(), changes));
    });
  }
}
