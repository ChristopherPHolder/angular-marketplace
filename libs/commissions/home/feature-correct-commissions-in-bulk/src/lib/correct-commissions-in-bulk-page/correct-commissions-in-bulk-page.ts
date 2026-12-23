import { Component, inject } from '@angular/core';
import { HomeStore } from '@marketplace/commissions/home/data-access';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { STEPS } from '../correct-commissions-in-bulk-steps';

/** When a rate was wrong, repair every sale it touched. */
@Component({
  selector: 'commissions-correct-commissions-in-bulk-page',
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
  templateUrl: './correct-commissions-in-bulk-page.html',
})
export class CorrectCommissionsInBulkPage {
  private readonly store = inject(HomeStore);

  protected readonly flow = injectFormFlow(
    'commissions/home/correct-commissions-in-bulk',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Correct commissions in bulk',
      description: 'When a rate was wrong, repair every sale it touched.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('correct-commissions-in-bulk', this.flow.answers()),
    );
  }
}
