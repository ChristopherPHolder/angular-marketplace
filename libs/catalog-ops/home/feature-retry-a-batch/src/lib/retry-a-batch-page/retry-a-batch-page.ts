import { Component, inject, input } from '@angular/core';
import { HomeStore } from '@marketplace/catalog-ops/home/data-access';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { STEPS } from '../retry-a-batch-steps';

/** Run the rejected rows again after a fix. */
@Component({
  selector: 'catalog-ops-retry-a-batch-page',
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
  templateUrl: './retry-a-batch-page.html',
})
export class RetryABatchPage {
  private readonly store = inject(HomeStore);

  /** What it is about, from the address: `?listingId=demo:4`. */
  readonly listingId = input<string>();

  protected readonly flow = injectFormFlow(
    'catalog-ops/home/retry-a-batch',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Retry a batch',
      description: 'Run the rejected rows again after a fix.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('retry-a-batch', this.flow.answers(), this.listingId()),
    );
  }
}
