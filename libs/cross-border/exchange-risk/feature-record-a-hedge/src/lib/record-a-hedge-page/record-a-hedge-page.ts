import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { ExchangeRiskStore } from '@marketplace/cross-border/exchange-risk/data-access';
import { Button } from '@marketplace/design-system/button';
import { STEPS } from '../record-a-hedge-steps';

/** Fix a rate today for money due later. */
@Component({
  selector: 'cross-border-record-a-hedge-page',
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
  templateUrl: './record-a-hedge-page.html',
})
export class RecordAHedgePage {
  private readonly store = inject(ExchangeRiskStore);

  protected readonly flow = injectFormFlow(
    'cross-border/exchange-risk/record-a-hedge',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Record a hedge',
      description: 'Fix a rate today for money due later.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('record-a-hedge', this.flow.answers()),
    );
  }
}
