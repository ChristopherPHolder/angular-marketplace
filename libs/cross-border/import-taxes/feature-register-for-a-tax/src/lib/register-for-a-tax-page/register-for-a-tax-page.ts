import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { ImportTaxesStore } from '@marketplace/cross-border/import-taxes/data-access';
import { Button } from '@marketplace/design-system/button';
import { STEPS } from '../register-for-a-tax-steps';

/** Register before the threshold, not after. */
@Component({
  selector: 'cross-border-register-for-a-tax-page',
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
  templateUrl: './register-for-a-tax-page.html',
})
export class RegisterForATaxPage {
  private readonly store = inject(ImportTaxesStore);

  protected readonly flow = injectFormFlow(
    'cross-border/import-taxes/register-for-a-tax',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Register for a tax',
      description: 'Register before the threshold, not after.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('register-for-a-tax', this.flow.answers()),
    );
  }
}
