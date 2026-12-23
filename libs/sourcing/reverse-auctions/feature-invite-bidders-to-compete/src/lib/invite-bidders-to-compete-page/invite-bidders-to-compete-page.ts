import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { ReverseAuctionsStore } from '@marketplace/sourcing/reverse-auctions/data-access';
import { STEPS } from '../invite-bidders-to-compete-steps';

/** Only qualified suppliers should be on the list. */
@Component({
  selector: 'sourcing-invite-bidders-to-compete-page',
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
  templateUrl: './invite-bidders-to-compete-page.html',
})
export class InviteBiddersToCompetePage {
  private readonly store = inject(ReverseAuctionsStore);

  protected readonly flow = injectFormFlow(
    'sourcing/reverse-auctions/invite-bidders-to-compete',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Invite bidders to compete',
      description: 'Only qualified suppliers should be on the list.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('invite-bidders-to-compete', this.flow.answers()),
    );
  }
}
