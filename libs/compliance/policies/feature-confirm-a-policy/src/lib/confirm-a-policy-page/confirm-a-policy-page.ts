import { Component, inject } from '@angular/core';
import { PoliciesStore } from '@marketplace/compliance/policies/data-access';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { STEPS } from '../confirm-a-policy-steps';

/** Read it first. Your name is kept with the date. */
@Component({
  selector: 'compliance-confirm-a-policy-page',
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
  templateUrl: './confirm-a-policy-page.html',
})
export class ConfirmAPolicyPage {
  private readonly store = inject(PoliciesStore);

  protected readonly flow = injectFormFlow(
    'compliance/policies/confirm-a-policy',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Confirm a policy',
      description: 'Read it first. Your name is kept with the date.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('confirm-a-policy', this.flow.answers()),
    );
  }
}
