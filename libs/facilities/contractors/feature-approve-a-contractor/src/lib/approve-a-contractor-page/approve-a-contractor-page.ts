import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { ContractorsStore } from '@marketplace/facilities/contractors/data-access';
import { STEPS } from '../approve-a-contractor-steps';

/** Check insurance and papers before the first job. */
@Component({
  selector: 'facilities-approve-a-contractor-page',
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
  templateUrl: './approve-a-contractor-page.html',
})
export class ApproveAContractorPage {
  private readonly store = inject(ContractorsStore);

  protected readonly flow = injectFormFlow(
    'facilities/contractors/approve-a-contractor',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Approve a contractor',
      description: 'Check insurance and papers before the first job.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('approve-a-contractor', this.flow.answers()),
    );
  }
}
