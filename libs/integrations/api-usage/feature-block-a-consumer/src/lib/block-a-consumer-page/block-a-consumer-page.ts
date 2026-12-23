import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { ApiUsageStore } from '@marketplace/integrations/api-usage/data-access';
import { STEPS } from '../block-a-consumer-steps';

/** Stop a caller that does harm. */
@Component({
  selector: 'integrations-block-a-consumer-page',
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
  templateUrl: './block-a-consumer-page.html',
})
export class BlockAConsumerPage {
  private readonly store = inject(ApiUsageStore);

  protected readonly flow = injectFormFlow(
    'integrations/api-usage/block-a-consumer',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Block a consumer',
      description: 'Stop a caller that does harm.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('block-a-consumer', this.flow.answers()),
    );
  }
}
