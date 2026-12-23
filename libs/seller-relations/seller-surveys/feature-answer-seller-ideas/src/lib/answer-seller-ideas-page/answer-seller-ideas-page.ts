import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { SellerSurveysStore } from '@marketplace/seller-relations/seller-surveys/data-access';
import { STEPS } from '../answer-seller-ideas-steps';

/** Say yes, not yet or no, and why. */
@Component({
  selector: 'seller-relations-answer-seller-ideas-page',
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
  templateUrl: './answer-seller-ideas-page.html',
})
export class AnswerSellerIdeasPage {
  private readonly store = inject(SellerSurveysStore);

  protected readonly flow = injectFormFlow(
    'seller-relations/seller-surveys/answer-seller-ideas',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Answer seller ideas',
      description: 'Say yes, not yet or no, and why.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('answer-seller-ideas', this.flow.answers()),
    );
  }
}
