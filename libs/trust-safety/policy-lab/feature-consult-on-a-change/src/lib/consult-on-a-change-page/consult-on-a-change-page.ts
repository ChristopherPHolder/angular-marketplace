import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { PolicyLabStore } from '@marketplace/trust-safety/policy-lab/data-access';
import { STEPS } from '../consult-on-a-change-steps';

/** Ask sellers and buyers before a rule changes. */
@Component({
  selector: 'trust-safety-consult-on-a-change-page',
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
  templateUrl: './consult-on-a-change-page.html',
})
export class ConsultOnAChangePage {
  private readonly store = inject(PolicyLabStore);

  protected readonly flow = injectFormFlow(
    'trust-safety/policy-lab/consult-on-a-change',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Consult on a change',
      description: 'Ask sellers and buyers before a rule changes.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('consult-on-a-change', this.flow.answers()),
    );
  }
}
