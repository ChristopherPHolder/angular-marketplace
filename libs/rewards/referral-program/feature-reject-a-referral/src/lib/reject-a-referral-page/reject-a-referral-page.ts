import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { ReferralProgramStore } from '@marketplace/rewards/referral-program/data-access';
import { STEPS } from '../reject-a-referral-steps';

/** Turn down an invitation that bends the rules. */
@Component({
  selector: 'rewards-reject-a-referral-page',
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
  templateUrl: './reject-a-referral-page.html',
})
export class RejectAReferralPage {
  private readonly store = inject(ReferralProgramStore);

  /** What it is about, from the address: `?userId=demo:4`. */
  readonly userId = input<string>();

  protected readonly flow = injectFormFlow(
    'rewards/referral-program/reject-a-referral',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Reject a referral',
      description: 'Turn down an invitation that bends the rules.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('reject-a-referral', this.flow.answers(), this.userId()),
    );
  }
}
