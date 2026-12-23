import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { CollectionsAgencyStore } from '@marketplace/treasury/collections-agency/data-access';
import { STEPS } from '../record-a-repayment-plan-steps';

/** Note agreed instalments. */
@Component({
  selector: 'treasury-record-a-repayment-plan-page',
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
  templateUrl: './record-a-repayment-plan-page.html',
})
export class RecordARepaymentPlanPage {
  private readonly store = inject(CollectionsAgencyStore);

  protected readonly flow = injectFormFlow(
    'treasury/collections-agency/record-a-repayment-plan',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Record a repayment plan',
      description: 'Note agreed instalments.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('record-a-repayment-plan', this.flow.answers()),
    );
  }
}
