import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { TimeClockStore } from '@marketplace/staff/time-clock/data-access';
import { STEPS } from '../correct-my-hours-steps';

/** Say which day is wrong, and what is right. */
@Component({
  selector: 'staff-correct-my-hours-page',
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
  templateUrl: './correct-my-hours-page.html',
})
export class CorrectMyHoursPage {
  private readonly store = inject(TimeClockStore);

  protected readonly flow = injectFormFlow(
    'staff/time-clock/correct-my-hours',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Correct my hours',
      description: 'Say which day is wrong, and what is right.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('correct-my-hours', this.flow.answers()),
    );
  }
}
