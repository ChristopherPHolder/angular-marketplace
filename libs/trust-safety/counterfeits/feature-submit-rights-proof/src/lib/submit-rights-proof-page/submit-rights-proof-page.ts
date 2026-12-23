import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { CounterfeitsStore } from '@marketplace/trust-safety/counterfeits/data-access';
import { STEPS } from '../submit-rights-proof-steps';

/** Register once, and your later reports go faster. */
@Component({
  selector: 'trust-safety-submit-rights-proof-page',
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
  templateUrl: './submit-rights-proof-page.html',
})
export class SubmitRightsProofPage {
  private readonly store = inject(CounterfeitsStore);

  /** What it is about, from the address: `?listingId=demo:4`. */
  readonly listingId = input<string>();

  protected readonly flow = injectFormFlow(
    'trust-safety/counterfeits/submit-rights-proof',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Submit rights proof',
      description: 'Register once, and your later reports go faster.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send(
        'submit-rights-proof',
        this.flow.answers(),
        this.listingId(),
      ),
    );
  }
}
