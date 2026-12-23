import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { SellerSurveysStore } from '@marketplace/seller-relations/seller-surveys/data-access';
import { STEPS } from '../ask-sellers-steps';

/** Short surveys get answered. */
@Component({
  selector: 'seller-relations-ask-sellers-page',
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
  templateUrl: './ask-sellers-page.html',
})
export class AskSellersPage {
  private readonly store = inject(SellerSurveysStore);

  protected readonly flow = injectFormFlow(
    'seller-relations/seller-surveys/ask-sellers',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Ask sellers',
      description: 'Short surveys get answered.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('ask-sellers', this.flow.answers()),
    );
  }
}
