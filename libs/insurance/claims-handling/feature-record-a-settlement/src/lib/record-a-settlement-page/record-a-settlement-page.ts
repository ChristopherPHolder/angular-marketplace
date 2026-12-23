import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { ClaimsHandlingStore } from '@marketplace/insurance/claims-handling/data-access';
import { STEPS } from '../record-a-settlement-steps';

/** Close a claim with what was agreed. */
@Component({
  selector: 'insurance-record-a-settlement-page',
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
  templateUrl: './record-a-settlement-page.html',
})
export class RecordASettlementPage {
  private readonly store = inject(ClaimsHandlingStore);

  protected readonly flow = injectFormFlow(
    'insurance/claims-handling/record-a-settlement',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Record a settlement',
      description: 'Close a claim with what was agreed.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('record-a-settlement', this.flow.answers()),
    );
  }
}
