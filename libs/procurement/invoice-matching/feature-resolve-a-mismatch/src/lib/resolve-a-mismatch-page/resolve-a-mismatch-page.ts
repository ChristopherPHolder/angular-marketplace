import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { InvoiceMatchingStore } from '@marketplace/procurement/invoice-matching/data-access';
import { STEPS } from '../resolve-a-mismatch-steps';

/** Decide what happens with the difference. */
@Component({
  selector: 'procurement-resolve-a-mismatch-page',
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
  templateUrl: './resolve-a-mismatch-page.html',
})
export class ResolveAMismatchPage {
  private readonly store = inject(InvoiceMatchingStore);

  protected readonly flow = injectFormFlow(
    'procurement/invoice-matching/resolve-a-mismatch',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Resolve a mismatch',
      description: 'Decide what happens with the difference.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('resolve-a-mismatch', this.flow.answers()),
    );
  }
}
