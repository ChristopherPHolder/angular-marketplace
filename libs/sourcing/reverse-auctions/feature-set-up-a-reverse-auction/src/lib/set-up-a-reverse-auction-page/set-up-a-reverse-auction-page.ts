import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { ReverseAuctionsStore } from '@marketplace/sourcing/reverse-auctions/data-access';
import { STEPS } from '../set-up-a-reverse-auction-steps';

/** Choose what is bought and how bids must fall. */
@Component({
  selector: 'sourcing-set-up-a-reverse-auction-page',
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
  templateUrl: './set-up-a-reverse-auction-page.html',
})
export class SetUpAReverseAuctionPage {
  private readonly store = inject(ReverseAuctionsStore);

  protected readonly flow = injectFormFlow(
    'sourcing/reverse-auctions/set-up-a-reverse-auction',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Set up a reverse auction',
      description: 'Choose what is bought and how bids must fall.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('set-up-a-reverse-auction', this.flow.answers()),
    );
  }
}
