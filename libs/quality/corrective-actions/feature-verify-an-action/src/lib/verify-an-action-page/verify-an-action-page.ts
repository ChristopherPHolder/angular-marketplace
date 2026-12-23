import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { CorrectiveActionsStore } from '@marketplace/quality/corrective-actions/data-access';
import { STEPS } from '../verify-an-action-steps';

/** Look for proof that the change works. */
@Component({
  selector: 'quality-verify-an-action-page',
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
  templateUrl: './verify-an-action-page.html',
})
export class VerifyAnActionPage {
  private readonly store = inject(CorrectiveActionsStore);

  protected readonly flow = injectFormFlow(
    'quality/corrective-actions/verify-an-action',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Verify an action',
      description: 'Look for proof that the change works.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('verify-an-action', this.flow.answers()),
    );
  }
}
