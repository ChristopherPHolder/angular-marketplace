import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { BrokersStore } from '@marketplace/cross-border/brokers/data-access';
import { Button } from '@marketplace/design-system/button';
import { STEPS } from '../send-broker-instructions-steps';

/** Tell them before the truck arrives. */
@Component({
  selector: 'cross-border-send-broker-instructions-page',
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
  templateUrl: './send-broker-instructions-page.html',
})
export class SendBrokerInstructionsPage {
  private readonly store = inject(BrokersStore);

  protected readonly flow = injectFormFlow(
    'cross-border/brokers/send-broker-instructions',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Send broker instructions',
      description: 'Tell them before the truck arrives.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('send-broker-instructions', this.flow.answers()),
    );
  }
}
