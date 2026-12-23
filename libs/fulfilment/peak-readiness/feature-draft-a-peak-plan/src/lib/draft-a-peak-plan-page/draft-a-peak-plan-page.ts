import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { PeakReadinessStore } from '@marketplace/fulfilment/peak-readiness/data-access';
import { STEPS } from '../draft-a-peak-plan-steps';

/** Start before the rush starts. */
@Component({
  selector: 'fulfilment-draft-a-peak-plan-page',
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
  templateUrl: './draft-a-peak-plan-page.html',
})
export class DraftAPeakPlanPage {
  private readonly store = inject(PeakReadinessStore);

  protected readonly flow = injectFormFlow(
    'fulfilment/peak-readiness/draft-a-peak-plan',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Draft a peak plan',
      description: 'Start before the rush starts.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('draft-a-peak-plan', this.flow.answers()),
    );
  }
}
