import { Component, inject } from '@angular/core';
import { ValidationRulesStore } from '@marketplace/catalog-ops/validation-rules/data-access';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { STEPS } from '../write-a-validation-rule-steps';

/** Say what a valid product looks like. */
@Component({
  selector: 'catalog-ops-write-a-validation-rule-page',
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
  templateUrl: './write-a-validation-rule-page.html',
})
export class WriteAValidationRulePage {
  private readonly store = inject(ValidationRulesStore);

  protected readonly flow = injectFormFlow(
    'catalog-ops/validation-rules/write-a-validation-rule',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Write a validation rule',
      description: 'Say what a valid product looks like.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('write-a-validation-rule', this.flow.answers()),
    );
  }
}
