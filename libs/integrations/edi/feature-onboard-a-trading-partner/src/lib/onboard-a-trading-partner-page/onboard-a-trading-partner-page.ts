import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { EdiStore } from '@marketplace/integrations/edi/data-access';
import { STEPS } from '../onboard-a-trading-partner-steps';

/** Agree on formats before real orders flow. */
@Component({
  selector: 'integrations-onboard-a-trading-partner-page',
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
  templateUrl: './onboard-a-trading-partner-page.html',
})
export class OnboardATradingPartnerPage {
  private readonly store = inject(EdiStore);

  protected readonly flow = injectFormFlow(
    'integrations/edi/onboard-a-trading-partner',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Onboard a trading partner',
      description: 'Agree on formats before real orders flow.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('onboard-a-trading-partner', this.flow.answers()),
    );
  }
}
