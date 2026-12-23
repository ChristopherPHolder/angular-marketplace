import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { GreenClaimsStore } from '@marketplace/sustainability/green-claims/data-access';
import { STEPS } from '../withdraw-a-claim-steps';

/** Remove a claim that no longer holds. */
@Component({
  selector: 'sustainability-withdraw-a-claim-page',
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
  templateUrl: './withdraw-a-claim-page.html',
})
export class WithdrawAClaimPage {
  private readonly store = inject(GreenClaimsStore);

  /** What it is about, from the address: `?listingId=demo:4`. */
  readonly listingId = input<string>();

  protected readonly flow = injectFormFlow(
    'sustainability/green-claims/withdraw-a-claim',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Withdraw a claim',
      description: 'Remove a claim that no longer holds.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send(
        'withdraw-a-claim',
        this.flow.answers(),
        this.listingId(),
      ),
    );
  }
}
