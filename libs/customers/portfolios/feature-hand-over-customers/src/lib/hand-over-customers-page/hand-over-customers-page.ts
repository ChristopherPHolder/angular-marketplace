import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { PortfoliosStore } from '@marketplace/customers/portfolios/data-access';
import { Button } from '@marketplace/design-system/button';
import { STEPS } from '../hand-over-customers-steps';

/** Add what your colleague should know. */
@Component({
  selector: 'customers-hand-over-customers-page',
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
  templateUrl: './hand-over-customers-page.html',
})
export class HandOverCustomersPage {
  private readonly store = inject(PortfoliosStore);

  /** What it is about, from the address: `?userId=demo:4`. */
  readonly userId = input<string>();

  protected readonly flow = injectFormFlow(
    'customers/portfolios/hand-over-customers',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Hand over customers',
      description: 'Add what your colleague should know.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send(
        'hand-over-customers',
        this.flow.answers(),
        this.userId(),
      ),
    );
  }
}
