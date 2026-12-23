import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { LateReturnsStore } from '@marketplace/rentals/late-returns/data-access';
import { STEPS } from '../send-a-late-reminder-steps';

/** A friendly word usually brings things back the same day. */
@Component({
  selector: 'rentals-send-a-late-reminder-page',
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
  templateUrl: './send-a-late-reminder-page.html',
})
export class SendALateReminderPage {
  private readonly store = inject(LateReturnsStore);

  protected readonly flow = injectFormFlow(
    'rentals/late-returns/send-a-late-reminder',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Send a late reminder',
      description: 'A friendly word usually brings things back the same day.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('send-a-late-reminder', this.flow.answers()),
    );
  }
}
