import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { AbsenteeBidsStore } from '@marketplace/saleroom/absentee-bids/data-access';
import { STEPS } from '../leave-a-bid-steps';

/** We bid for you, as low as the others allow. */
@Component({
  selector: 'saleroom-leave-a-bid-page',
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
  templateUrl: './leave-a-bid-page.html',
})
export class LeaveABidPage {
  private readonly store = inject(AbsenteeBidsStore);

  protected readonly flow = injectFormFlow(
    'saleroom/absentee-bids/leave-a-bid',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Leave a bid',
      description: 'We bid for you, as low as the others allow.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('leave-a-bid', this.flow.answers()),
    );
  }
}
