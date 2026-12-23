import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { BatchTracingStore } from '@marketplace/quality/batch-tracing/data-access';
import { STEPS } from '../register-a-batch-steps';

/** Give incoming goods a number you can follow. */
@Component({
  selector: 'quality-register-a-batch-page',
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
  templateUrl: './register-a-batch-page.html',
})
export class RegisterABatchPage {
  private readonly store = inject(BatchTracingStore);

  protected readonly flow = injectFormFlow(
    'quality/batch-tracing/register-a-batch',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Register a batch',
      description: 'Give incoming goods a number you can follow.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('register-a-batch', this.flow.answers()),
    );
  }
}
