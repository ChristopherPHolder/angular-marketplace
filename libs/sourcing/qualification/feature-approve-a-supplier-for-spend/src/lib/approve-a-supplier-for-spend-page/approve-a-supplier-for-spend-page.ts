import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { QualificationStore } from '@marketplace/sourcing/qualification/data-access';
import { STEPS } from '../approve-a-supplier-for-spend-steps';

/** Say what may be bought from them, and how much. */
@Component({
  selector: 'sourcing-approve-a-supplier-for-spend-page',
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
  templateUrl: './approve-a-supplier-for-spend-page.html',
})
export class ApproveASupplierForSpendPage {
  private readonly store = inject(QualificationStore);

  protected readonly flow = injectFormFlow(
    'sourcing/qualification/approve-a-supplier-for-spend',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Approve a supplier for spend',
      description: 'Say what may be bought from them, and how much.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('approve-a-supplier-for-spend', this.flow.answers()),
    );
  }
}
