import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { AccountRiskStore } from '@marketplace/trust-safety/account-risk/data-access';
import { STEPS } from '../set-a-risk-rule-steps';

/** Turn a pattern you keep seeing into a rule. */
@Component({
  selector: 'trust-safety-set-a-risk-rule-page',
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
  templateUrl: './set-a-risk-rule-page.html',
})
export class SetARiskRulePage {
  private readonly store = inject(AccountRiskStore);

  /** What it is about, from the address: `?userId=demo:4`. */
  readonly userId = input<string>();

  protected readonly flow = injectFormFlow(
    'trust-safety/account-risk/set-a-risk-rule',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Set a risk rule',
      description: 'Turn a pattern you keep seeing into a rule.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('set-a-risk-rule', this.flow.answers(), this.userId()),
    );
  }
}
