import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { TradeAgreementsStore } from '@marketplace/cross-border/trade-agreements/data-access';
import { Button } from '@marketplace/design-system/button';
import { STEPS } from '../request-an-origin-proof-steps';

/** Without proof the full duty applies. */
@Component({
  selector: 'cross-border-request-an-origin-proof-page',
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
  templateUrl: './request-an-origin-proof-page.html',
})
export class RequestAnOriginProofPage {
  private readonly store = inject(TradeAgreementsStore);

  protected readonly flow = injectFormFlow(
    'cross-border/trade-agreements/request-an-origin-proof',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Request an origin proof',
      description: 'Without proof the full duty applies.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('request-an-origin-proof', this.flow.answers()),
    );
  }
}
