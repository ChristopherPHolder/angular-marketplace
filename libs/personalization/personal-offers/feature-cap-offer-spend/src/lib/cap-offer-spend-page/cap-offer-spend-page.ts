import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { PersonalOffersStore } from '@marketplace/personalization/personal-offers/data-access';
import { STEPS } from '../cap-offer-spend-steps';

/** No discount without a ceiling. */
@Component({
  selector: 'personalization-cap-offer-spend-page',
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
  templateUrl: './cap-offer-spend-page.html',
})
export class CapOfferSpendPage {
  private readonly store = inject(PersonalOffersStore);

  protected readonly flow = injectFormFlow(
    'personalization/personal-offers/cap-offer-spend',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Cap offer spend',
      description: 'No discount without a ceiling.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('cap-offer-spend', this.flow.answers()),
    );
  }
}
