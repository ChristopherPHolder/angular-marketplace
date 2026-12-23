import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { ApiUsageStore } from '@marketplace/integrations/api-usage/data-access';
import { STEPS } from '../set-a-quota-for-a-consumer-steps';

/** A fair limit keeps the interface quick for everybody. */
@Component({
  selector: 'integrations-set-a-quota-for-a-consumer-page',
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
  templateUrl: './set-a-quota-for-a-consumer-page.html',
})
export class SetAQuotaForAConsumerPage {
  private readonly store = inject(ApiUsageStore);

  protected readonly flow = injectFormFlow(
    'integrations/api-usage/set-a-quota-for-a-consumer',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Set a quota for a consumer',
      description: 'A fair limit keeps the interface quick for everybody.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('set-a-quota-for-a-consumer', this.flow.answers()),
    );
  }
}
