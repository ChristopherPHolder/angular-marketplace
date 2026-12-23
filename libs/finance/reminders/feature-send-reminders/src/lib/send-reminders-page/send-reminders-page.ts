import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { RemindersStore } from '@marketplace/finance/reminders/data-access';
import { STEPS } from '../send-reminders-steps';

/** Choose how friendly to be. Nobody gets two in one week. */
@Component({
  selector: 'finance-send-reminders-page',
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
  templateUrl: './send-reminders-page.html',
})
export class SendRemindersPage {
  private readonly store = inject(RemindersStore);

  protected readonly flow = injectFormFlow(
    'finance/reminders/send-reminders',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Send reminders',
      description: 'Choose how friendly to be. Nobody gets two in one week.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('send-reminders', this.flow.answers()),
    );
  }
}
