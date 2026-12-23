import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { SourcingRulesStore } from '@marketplace/fulfilment/sourcing-rules/data-access';
import { STEPS } from '../write-a-sourcing-rule-steps';

/** Decide what matters when two places could ship. */
@Component({
  selector: 'fulfilment-write-a-sourcing-rule-page',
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
  templateUrl: './write-a-sourcing-rule-page.html',
})
export class WriteASourcingRulePage {
  private readonly store = inject(SourcingRulesStore);

  protected readonly flow = injectFormFlow(
    'fulfilment/sourcing-rules/write-a-sourcing-rule',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Write a sourcing rule',
      description: 'Decide what matters when two places could ship.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('write-a-sourcing-rule', this.flow.answers()),
    );
  }
}
