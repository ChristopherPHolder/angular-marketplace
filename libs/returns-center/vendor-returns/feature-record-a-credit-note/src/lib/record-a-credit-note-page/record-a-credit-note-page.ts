import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { VendorReturnsStore } from '@marketplace/returns-center/vendor-returns/data-access';
import { STEPS } from '../record-a-credit-note-steps';

/** Tick off what a supplier has paid back. */
@Component({
  selector: 'returns-center-record-a-credit-note-page',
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
  templateUrl: './record-a-credit-note-page.html',
})
export class RecordACreditNotePage {
  private readonly store = inject(VendorReturnsStore);

  protected readonly flow = injectFormFlow(
    'returns-center/vendor-returns/record-a-credit-note',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Record a credit note',
      description: 'Tick off what a supplier has paid back.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('record-a-credit-note', this.flow.answers()),
    );
  }
}
