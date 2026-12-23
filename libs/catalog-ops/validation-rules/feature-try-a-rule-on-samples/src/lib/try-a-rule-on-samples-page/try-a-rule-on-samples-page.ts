import { Component, inject } from '@angular/core';
import { ValidationRulesStore } from '@marketplace/catalog-ops/validation-rules/data-access';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { STEPS } from '../try-a-rule-on-samples-steps';

/** Check a rule against sample rows first. */
@Component({
  selector: 'catalog-ops-try-a-rule-on-samples-page',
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
  templateUrl: './try-a-rule-on-samples-page.html',
})
export class TryARuleOnSamplesPage {
  private readonly store = inject(ValidationRulesStore);

  protected readonly flow = injectFormFlow(
    'catalog-ops/validation-rules/try-a-rule-on-samples',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Try a rule on samples',
      description: 'Check a rule against sample rows first.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('try-a-rule-on-samples', this.flow.answers()),
    );
  }
}
