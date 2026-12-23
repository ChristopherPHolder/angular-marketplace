import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { ComplaintAnalysisStore } from '@marketplace/quality/complaint-analysis/data-access';
import { STEPS } from '../link-a-complaint-to-a-product-steps';

/** Tie a complaint to the item it is about. */
@Component({
  selector: 'quality-link-a-complaint-to-a-product-page',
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
  templateUrl: './link-a-complaint-to-a-product-page.html',
})
export class LinkAComplaintToAProductPage {
  private readonly store = inject(ComplaintAnalysisStore);

  /** What it is about, from the address: `?caseId=demo:4`. */
  readonly caseId = input<string>();

  protected readonly flow = injectFormFlow(
    'quality/complaint-analysis/link-a-complaint-to-a-product',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Link a complaint to a product',
      description: 'Tie a complaint to the item it is about.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send(
        'link-a-complaint-to-a-product',
        this.flow.answers(),
        this.caseId(),
      ),
    );
  }
}
