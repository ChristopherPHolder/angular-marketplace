import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { PolicyLabStore } from '@marketplace/trust-safety/policy-lab/data-access';
import { STEPS } from '../draft-a-community-rule-steps';

/** Write the rule, then say what it is meant to stop. */
@Component({
  selector: 'trust-safety-draft-a-community-rule-page',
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
  templateUrl: './draft-a-community-rule-page.html',
})
export class DraftACommunityRulePage {
  private readonly store = inject(PolicyLabStore);

  protected readonly flow = injectFormFlow(
    'trust-safety/policy-lab/draft-a-community-rule',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Draft a community rule',
      description: 'Write the rule, then say what it is meant to stop.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('draft-a-community-rule', this.flow.answers()),
    );
  }
}
