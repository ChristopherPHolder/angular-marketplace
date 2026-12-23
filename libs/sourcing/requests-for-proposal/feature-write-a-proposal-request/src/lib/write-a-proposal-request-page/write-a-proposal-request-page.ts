import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { RequestsForProposalStore } from '@marketplace/sourcing/requests-for-proposal/data-access';
import { STEPS } from '../write-a-proposal-request-steps';

/** Give every bidder the same brief. */
@Component({
  selector: 'sourcing-write-a-proposal-request-page',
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
  templateUrl: './write-a-proposal-request-page.html',
})
export class WriteAProposalRequestPage {
  private readonly store = inject(RequestsForProposalStore);

  protected readonly flow = injectFormFlow(
    'sourcing/requests-for-proposal/write-a-proposal-request',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Write a proposal request',
      description: 'Give every bidder the same brief.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('write-a-proposal-request', this.flow.answers()),
    );
  }
}
