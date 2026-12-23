import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { SavingsStore } from '@marketplace/procurement/savings/data-access';
import { STEPS } from '../log-a-saving-steps';

/** Write down a saving while the numbers are fresh. */
@Component({
  selector: 'procurement-log-a-saving-page',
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
  templateUrl: './log-a-saving-page.html',
})
export class LogASavingPage {
  private readonly store = inject(SavingsStore);

  protected readonly flow = injectFormFlow(
    'procurement/savings/log-a-saving',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Log a saving',
      description: 'Write down a saving while the numbers are fresh.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('log-a-saving', this.flow.answers()),
    );
  }
}
