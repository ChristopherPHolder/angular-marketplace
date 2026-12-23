import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { OnboardingProgramStore } from '@marketplace/seller-relations/onboarding-program/data-access';
import { STEPS } from '../unblock-a-seller-steps';

/** Name what they are stuck on and who can help. */
@Component({
  selector: 'seller-relations-unblock-a-seller-page',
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
  templateUrl: './unblock-a-seller-page.html',
})
export class UnblockASellerPage {
  private readonly store = inject(OnboardingProgramStore);

  protected readonly flow = injectFormFlow(
    'seller-relations/onboarding-program/unblock-a-seller',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Unblock a seller',
      description: 'Name what they are stuck on and who can help.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('unblock-a-seller', this.flow.answers()),
    );
  }
}
