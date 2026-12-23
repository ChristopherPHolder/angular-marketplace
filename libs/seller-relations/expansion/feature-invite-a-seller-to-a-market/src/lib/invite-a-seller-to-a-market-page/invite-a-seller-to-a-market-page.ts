import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { ExpansionStore } from '@marketplace/seller-relations/expansion/data-access';
import { STEPS } from '../invite-a-seller-to-a-market-steps';

/** Show a seller where else their goods would sell. */
@Component({
  selector: 'seller-relations-invite-a-seller-to-a-market-page',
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
  templateUrl: './invite-a-seller-to-a-market-page.html',
})
export class InviteASellerToAMarketPage {
  private readonly store = inject(ExpansionStore);

  protected readonly flow = injectFormFlow(
    'seller-relations/expansion/invite-a-seller-to-a-market',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Invite a seller to a market',
      description: 'Show a seller where else their goods would sell.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('invite-a-seller-to-a-market', this.flow.answers()),
    );
  }
}
