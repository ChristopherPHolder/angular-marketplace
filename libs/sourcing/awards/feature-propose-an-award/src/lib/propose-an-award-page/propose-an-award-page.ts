import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { AwardsStore } from '@marketplace/sourcing/awards/data-access';
import { STEPS } from '../propose-an-award-steps';

/** Recommend a winner and say why. */
@Component({
  selector: 'sourcing-propose-an-award-page',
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
  templateUrl: './propose-an-award-page.html',
})
export class ProposeAnAwardPage {
  private readonly store = inject(AwardsStore);

  protected readonly flow = injectFormFlow(
    'sourcing/awards/propose-an-award',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Propose an award',
      description: 'Recommend a winner and say why.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('propose-an-award', this.flow.answers()),
    );
  }
}
