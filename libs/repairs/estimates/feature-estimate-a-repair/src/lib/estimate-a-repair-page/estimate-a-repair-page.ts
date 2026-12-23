import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { EstimatesStore } from '@marketplace/repairs/estimates/data-access';
import { STEPS } from '../estimate-a-repair-steps';

/** What it takes and what it costs, before anybody starts. */
@Component({
  selector: 'repairs-estimate-a-repair-page',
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
  templateUrl: './estimate-a-repair-page.html',
})
export class EstimateARepairPage {
  private readonly store = inject(EstimatesStore);

  protected readonly flow = injectFormFlow(
    'repairs/estimates/estimate-a-repair',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Estimate a repair',
      description: 'What it takes and what it costs, before anybody starts.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('estimate-a-repair', this.flow.answers()),
    );
  }
}
