import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { VerificationStore } from '@marketplace/seller-success/verification/data-access';
import { STEPS } from '../update-ownership-details-steps';

/** Tell us who owns the business. */
@Component({
  selector: 'seller-success-update-ownership-details-page',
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
  templateUrl: './update-ownership-details-page.html',
})
export class UpdateOwnershipDetailsPage {
  private readonly store = inject(VerificationStore);

  protected readonly flow = injectFormFlow(
    'seller-success/verification/update-ownership-details',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Update ownership details',
      description: 'Tell us who owns the business.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('update-ownership-details', this.flow.answers()),
    );
  }
}
