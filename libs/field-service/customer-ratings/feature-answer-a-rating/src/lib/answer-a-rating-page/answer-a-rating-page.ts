import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { CustomerRatingsStore } from '@marketplace/field-service/customer-ratings/data-access';
import { STEPS } from '../answer-a-rating-steps';

/** Reply calmly, and offer a way to put it right. */
@Component({
  selector: 'field-service-answer-a-rating-page',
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
  templateUrl: './answer-a-rating-page.html',
})
export class AnswerARatingPage {
  private readonly store = inject(CustomerRatingsStore);

  protected readonly flow = injectFormFlow(
    'field-service/customer-ratings/answer-a-rating',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Answer a rating',
      description: 'Reply calmly, and offer a way to put it right.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('answer-a-rating', this.flow.answers()),
    );
  }
}
