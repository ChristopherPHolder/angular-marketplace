import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { JourneysOnsiteStore } from '@marketplace/personalization/journeys-onsite/data-access';
import { STEPS } from '../design-a-journey-steps';

/** Plan what a visitor meets, step by step. */
@Component({
  selector: 'personalization-design-a-journey-page',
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
  templateUrl: './design-a-journey-page.html',
})
export class DesignAJourneyPage {
  private readonly store = inject(JourneysOnsiteStore);

  protected readonly flow = injectFormFlow(
    'personalization/journeys-onsite/design-a-journey',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Design a journey',
      description: 'Plan what a visitor meets, step by step.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('design-a-journey', this.flow.answers()),
    );
  }
}
