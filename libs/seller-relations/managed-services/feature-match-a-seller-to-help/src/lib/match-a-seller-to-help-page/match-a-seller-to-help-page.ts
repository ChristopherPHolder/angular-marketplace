import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { ManagedServicesStore } from '@marketplace/seller-relations/managed-services/data-access';
import { STEPS } from '../match-a-seller-to-help-steps';

/** Connect a seller's problem with someone who solves it. */
@Component({
  selector: 'seller-relations-match-a-seller-to-help-page',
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
  templateUrl: './match-a-seller-to-help-page.html',
})
export class MatchASellerToHelpPage {
  private readonly store = inject(ManagedServicesStore);

  protected readonly flow = injectFormFlow(
    'seller-relations/managed-services/match-a-seller-to-help',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Match a seller to help',
      description: 'Connect a seller’s problem with someone who solves it.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('match-a-seller-to-help', this.flow.answers()),
    );
  }
}
