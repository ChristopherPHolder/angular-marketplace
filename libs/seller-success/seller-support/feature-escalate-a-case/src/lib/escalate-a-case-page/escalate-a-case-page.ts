import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { SellerSupportStore } from '@marketplace/seller-success/seller-support/data-access';
import { STEPS } from '../escalate-a-case-steps';

/** Not solved? Ask for another pair of eyes. */
@Component({
  selector: 'seller-success-escalate-a-case-page',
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
  templateUrl: './escalate-a-case-page.html',
})
export class EscalateACasePage {
  private readonly store = inject(SellerSupportStore);

  /** What it is about, from the address: `?caseId=demo:4`. */
  readonly caseId = input<string>();

  protected readonly flow = injectFormFlow(
    'seller-success/seller-support/escalate-a-case',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Escalate a case',
      description: 'Not solved? Ask for another pair of eyes.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('escalate-a-case', this.flow.answers(), this.caseId()),
    );
  }
}
