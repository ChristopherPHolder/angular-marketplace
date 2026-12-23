import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { AdviceStore } from '@marketplace/product/advice/data-access';
import { STEPS } from '../find-what-suits-me-steps';

/** A few questions about how you live, and we suggest what fits. */
@Component({
  selector: 'product-find-what-suits-me-page',
  imports: [FormFlowView, FormSuccess, PageHeading, PageLayout, Slot],
  templateUrl: './find-what-suits-me-page.html',
})
export class FindWhatSuitsMePage {
  private readonly store = inject(AdviceStore);

  /** What it is about, from the address: `?listingId=demo:4`. */
  readonly listingId = input<string>();

  protected readonly flow = injectFormFlow(
    'product/advice/find-what-suits-me',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Find what suits me',
      description:
        'A few questions about how you live, and we suggest what fits.',
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send(
        'find-what-suits-me',
        this.flow.answers(),
        this.listingId(),
      ),
    );
  }
}
