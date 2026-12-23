import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { BrokersStore } from '@marketplace/cross-border/brokers/data-access';
import { Button } from '@marketplace/design-system/button';
import { STEPS } from '../appoint-a-broker-steps';

/** Choose somebody who knows that border. */
@Component({
  selector: 'cross-border-appoint-a-broker-page',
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
  templateUrl: './appoint-a-broker-page.html',
})
export class AppointABrokerPage {
  private readonly store = inject(BrokersStore);

  protected readonly flow = injectFormFlow(
    'cross-border/brokers/appoint-a-broker',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Appoint a broker',
      description: 'Choose somebody who knows that border.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('appoint-a-broker', this.flow.answers()),
    );
  }
}
