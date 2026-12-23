import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { SavingsStore } from '@marketplace/procurement/savings/data-access';
import { STEPS } from '../validate-a-saving-steps';

/** Finance checks the figures before they are reported. */
@Component({
  selector: 'procurement-validate-a-saving-page',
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
  templateUrl: './validate-a-saving-page.html',
})
export class ValidateASavingPage {
  private readonly store = inject(SavingsStore);

  protected readonly flow = injectFormFlow(
    'procurement/savings/validate-a-saving',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Validate a saving',
      description: 'Finance checks the figures before they are reported.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('validate-a-saving', this.flow.answers()),
    );
  }
}
