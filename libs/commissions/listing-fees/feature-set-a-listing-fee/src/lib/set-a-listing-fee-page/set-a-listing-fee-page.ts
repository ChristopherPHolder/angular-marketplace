import { Component, inject } from '@angular/core';
import { ListingFeesStore } from '@marketplace/commissions/listing-fees/data-access';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { STEPS } from '../set-a-listing-fee-steps';

/** A small fee keeps the shelves tidy. */
@Component({
  selector: 'commissions-set-a-listing-fee-page',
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
  templateUrl: './set-a-listing-fee-page.html',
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
export class SetAListingFeePage {
  private readonly store = inject(ListingFeesStore);

  protected readonly kept = this.store.settings('set-a-listing-fee');

  protected readonly flow = injectFormFlow(
    'commissions/listing-fees/set-a-listing-fee',
    STEPS,
    {
      start: () => (this.kept.hasValue() ? this.kept.value() : {}),
    },
  );

  constructor() {
    describePage(() => ({
      title: 'Set a listing fee',
      description: 'A small fee keeps the shelves tidy.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.keep('set-a-listing-fee', this.flow.answers()),
    );
  }
}
