import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { RefundDecisionsStore } from '@marketplace/returns-center/refund-decisions/data-access';
import { STEPS } from '../approve-a-partial-refund-steps';

/** Give back part when part is the fair answer. */
@Component({
  selector: 'returns-center-approve-a-partial-refund-page',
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
  templateUrl: './approve-a-partial-refund-page.html',
})
export class ApproveAPartialRefundPage {
  private readonly store = inject(RefundDecisionsStore);

  protected readonly flow = injectFormFlow(
    'returns-center/refund-decisions/approve-a-partial-refund',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Approve a partial refund',
      description: 'Give back part when part is the fair answer.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('approve-a-partial-refund', this.flow.answers()),
    );
  }
}
