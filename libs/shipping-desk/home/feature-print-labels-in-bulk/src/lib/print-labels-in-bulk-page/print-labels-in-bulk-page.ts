import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { HomeStore } from '@marketplace/shipping-desk/home/data-access';
import { STEPS } from '../print-labels-in-bulk-steps';

/** A whole morning’s labels in one go. */
@Component({
  selector: 'shipping-desk-print-labels-in-bulk-page',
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
  templateUrl: './print-labels-in-bulk-page.html',
})
export class PrintLabelsInBulkPage {
  private readonly store = inject(HomeStore);

  protected readonly flow = injectFormFlow(
    'shipping-desk/home/print-labels-in-bulk',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Print labels in bulk',
      description: 'A whole morning’s labels in one go.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('print-labels-in-bulk', this.flow.answers()),
    );
  }
}
