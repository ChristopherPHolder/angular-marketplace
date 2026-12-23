import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { SupplierDiscoveryStore } from '@marketplace/sourcing/supplier-discovery/data-access';
import { STEPS } from '../invite-a-candidate-steps';

/** Ask a company to join and be assessed. */
@Component({
  selector: 'sourcing-invite-a-candidate-page',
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
  templateUrl: './invite-a-candidate-page.html',
})
export class InviteACandidatePage {
  private readonly store = inject(SupplierDiscoveryStore);

  protected readonly flow = injectFormFlow(
    'sourcing/supplier-discovery/invite-a-candidate',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Invite a candidate',
      description: 'Ask a company to join and be assessed.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('invite-a-candidate', this.flow.answers()),
    );
  }
}
