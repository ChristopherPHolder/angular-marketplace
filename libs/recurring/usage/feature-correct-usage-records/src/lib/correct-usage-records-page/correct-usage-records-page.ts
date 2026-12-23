import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { UsageStore } from '@marketplace/recurring/usage/data-access';
import { STEPS } from '../correct-usage-records-steps';

/** Fix a wrong reading before it is billed. */
@Component({
  selector: 'recurring-correct-usage-records-page',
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
  templateUrl: './correct-usage-records-page.html',
})
export class CorrectUsageRecordsPage {
  private readonly store = inject(UsageStore);

  protected readonly flow = injectFormFlow(
    'recurring/usage/correct-usage-records',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Correct usage records',
      description: 'Fix a wrong reading before it is billed.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('correct-usage-records', this.flow.answers()),
    );
  }
}
