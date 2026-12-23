import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { BatchTracingStore } from '@marketplace/quality/batch-tracing/data-access';
import { STEPS } from '../quarantine-a-batch-steps';

/** Stop every piece of a batch from being sold. */
@Component({
  selector: 'quality-quarantine-a-batch-page',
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
  templateUrl: './quarantine-a-batch-page.html',
})
export class QuarantineABatchPage {
  private readonly store = inject(BatchTracingStore);

  protected readonly flow = injectFormFlow(
    'quality/batch-tracing/quarantine-a-batch',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Quarantine a batch',
      description: 'Stop every piece of a batch from being sold.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('quarantine-a-batch', this.flow.answers()),
    );
  }
}
