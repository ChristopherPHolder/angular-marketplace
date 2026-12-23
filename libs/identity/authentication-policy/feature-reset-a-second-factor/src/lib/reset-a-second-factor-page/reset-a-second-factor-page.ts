import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { AuthenticationPolicyStore } from '@marketplace/identity/authentication-policy/data-access';
import { STEPS } from '../reset-a-second-factor-steps';

/** A lost phone shouldn't lock anyone out for good. */
@Component({
  selector: 'identity-reset-a-second-factor-page',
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
  templateUrl: './reset-a-second-factor-page.html',
})
export class ResetASecondFactorPage {
  private readonly store = inject(AuthenticationPolicyStore);

  /** What it is about, from the address: `?userId=demo:4`. */
  readonly userId = input<string>();

  protected readonly flow = injectFormFlow(
    'identity/authentication-policy/reset-a-second-factor',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Reset a second factor',
      description: 'A lost phone shouldn’t lock anyone out for good.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send(
        'reset-a-second-factor',
        this.flow.answers(),
        this.userId(),
      ),
    );
  }
}
