import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { AvailabilityCalendarStore } from '@marketplace/rentals/availability-calendar/data-access';
import { STEPS } from '../block-dates-steps';

/** Keep an asset off the calendar, for repairs or your own use. */
@Component({
  selector: 'rentals-block-dates-page',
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
  templateUrl: './block-dates-page.html',
})
export class BlockDatesPage {
  private readonly store = inject(AvailabilityCalendarStore);

  protected readonly flow = injectFormFlow(
    'rentals/availability-calendar/block-dates',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Block dates',
      description:
        'Keep an asset off the calendar, for repairs or your own use.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('block-dates', this.flow.answers()),
    );
  }
}
