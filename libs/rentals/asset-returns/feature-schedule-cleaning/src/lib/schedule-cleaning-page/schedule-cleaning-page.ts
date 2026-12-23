import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { AssetReturnsStore } from '@marketplace/rentals/asset-returns/data-access';
import { STEPS } from '../schedule-cleaning-steps';

/** Get an asset ready for the next renter. */
@Component({
  selector: 'rentals-schedule-cleaning-page',
  imports: [
    Button,
    FormFlowView,
    FormSuccess,
    MarketLink,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './schedule-cleaning-page.html',
})
export class ScheduleCleaningPage {
  private readonly store = inject(AssetReturnsStore);

  protected readonly flow = injectFormFlow(
    'rentals/asset-returns/schedule-cleaning',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Schedule cleaning',
      description: 'Get an asset ready for the next renter.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('schedule-cleaning', this.flow.answers()),
    );
  }
}
