import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { JourneysOnsiteStore } from '@marketplace/personalization/journeys-onsite/data-access';
import { STEPS } from '../add-a-journey-step-steps';

/** One nudge at the right moment. */
@Component({
  selector: 'personalization-add-a-journey-step-page',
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
  templateUrl: './add-a-journey-step-page.html',
})
export class AddAJourneyStepPage {
  private readonly store = inject(JourneysOnsiteStore);

  protected readonly flow = injectFormFlow(
    'personalization/journeys-onsite/add-a-journey-step',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Add a journey step',
      description: 'One nudge at the right moment.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('add-a-journey-step', this.flow.answers()),
    );
  }
}
