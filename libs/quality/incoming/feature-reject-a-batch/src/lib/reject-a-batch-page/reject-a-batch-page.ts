import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { IncomingStore } from '@marketplace/quality/incoming/data-access';
import { STEPS } from '../reject-a-batch-steps';

/** Send back goods that fail. */
@Component({
  selector: 'quality-reject-a-batch-page',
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
  templateUrl: './reject-a-batch-page.html',
})
export class RejectABatchPage {
  private readonly store = inject(IncomingStore);

  protected readonly flow = injectFormFlow(
    'quality/incoming/reject-a-batch',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Reject a batch',
      description: 'Send back goods that fail.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('reject-a-batch', this.flow.answers()),
    );
  }
}
