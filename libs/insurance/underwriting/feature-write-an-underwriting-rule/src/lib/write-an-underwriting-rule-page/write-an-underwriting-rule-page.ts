import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { UnderwritingStore } from '@marketplace/insurance/underwriting/data-access';
import { STEPS } from '../write-an-underwriting-rule-steps';

/** Let the plain cases decide themselves. */
@Component({
  selector: 'insurance-write-an-underwriting-rule-page',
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
  templateUrl: './write-an-underwriting-rule-page.html',
})
export class WriteAnUnderwritingRulePage {
  private readonly store = inject(UnderwritingStore);

  protected readonly flow = injectFormFlow(
    'insurance/underwriting/write-an-underwriting-rule',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Write an underwriting rule',
      description: 'Let the plain cases decide themselves.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('write-an-underwriting-rule', this.flow.answers()),
    );
  }
}
