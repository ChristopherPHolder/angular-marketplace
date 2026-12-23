import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { LocalRulesStore } from '@marketplace/cross-border/local-rules/data-access';
import { Button } from '@marketplace/design-system/button';
import { STEPS } from '../record-a-local-rule-steps';

/** Write down what you learnt, so it stays learnt. */
@Component({
  selector: 'cross-border-record-a-local-rule-page',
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
  templateUrl: './record-a-local-rule-page.html',
})
export class RecordALocalRulePage {
  private readonly store = inject(LocalRulesStore);

  protected readonly flow = injectFormFlow(
    'cross-border/local-rules/record-a-local-rule',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Record a local rule',
      description: 'Write down what you learnt, so it stays learnt.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('record-a-local-rule', this.flow.answers()),
    );
  }
}
