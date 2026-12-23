import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { PolicyCenterStore } from '@marketplace/seller-success/policy-center/data-access';
import { STEPS } from '../acknowledge-a-policy-steps';

/** Confirm that you understood a rule. */
@Component({
  selector: 'seller-success-acknowledge-a-policy-page',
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
  templateUrl: './acknowledge-a-policy-page.html',
})
export class AcknowledgeAPolicyPage {
  private readonly store = inject(PolicyCenterStore);

  protected readonly flow = injectFormFlow(
    'seller-success/policy-center/acknowledge-a-policy',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Acknowledge a policy',
      description: 'Confirm that you understood a rule.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('acknowledge-a-policy', this.flow.answers()),
    );
  }
}
