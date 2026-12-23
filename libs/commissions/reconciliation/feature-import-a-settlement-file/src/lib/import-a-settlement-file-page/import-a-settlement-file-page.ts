import { Component, inject } from '@angular/core';
import { ReconciliationStore } from '@marketplace/commissions/reconciliation/data-access';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { STEPS } from '../import-a-settlement-file-steps';

/** Bring in the provider's daily file when it didn't arrive by itself. */
@Component({
  selector: 'commissions-import-a-settlement-file-page',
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
  templateUrl: './import-a-settlement-file-page.html',
})
export class ImportASettlementFilePage {
  private readonly store = inject(ReconciliationStore);

  protected readonly flow = injectFormFlow(
    'commissions/reconciliation/import-a-settlement-file',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Import a settlement file',
      description:
        'Bring in the provider’s daily file when it didn’t arrive by itself.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('import-a-settlement-file', this.flow.answers()),
    );
  }
}
