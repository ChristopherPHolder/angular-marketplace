import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { ProofStore } from '@marketplace/product/proof/data-access';
import { STEPS } from '../ask-for-a-check-steps';

/** An independent specialist looks at it before you pay. */
@Component({
  selector: 'product-ask-for-a-check-page',
  imports: [FormFlowView, FormSuccess, PageHeading, PageLayout, Slot],
  templateUrl: './ask-for-a-check-page.html',
})
export class AskForACheckPage {
  private readonly store = inject(ProofStore);

  /** What it is about, from the address: `?listingId=demo:4`. */
  readonly listingId = input<string>();

  protected readonly flow = injectFormFlow(
    'product/proof/ask-for-a-check',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Ask for a check',
      description: 'An independent specialist looks at it before you pay.',
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('ask-for-a-check', this.flow.answers(), this.listingId()),
    );
  }
}
