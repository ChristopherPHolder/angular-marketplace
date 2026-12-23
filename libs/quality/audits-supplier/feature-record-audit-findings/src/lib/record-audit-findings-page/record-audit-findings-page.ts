import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { AuditsSupplierStore } from '@marketplace/quality/audits-supplier/data-access';
import { STEPS } from '../record-audit-findings-steps';

/** Write up what you saw at the site. */
@Component({
  selector: 'quality-record-audit-findings-page',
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
  templateUrl: './record-audit-findings-page.html',
})
export class RecordAuditFindingsPage {
  private readonly store = inject(AuditsSupplierStore);

  protected readonly flow = injectFormFlow(
    'quality/audits-supplier/record-audit-findings',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Record audit findings',
      description: 'Write up what you saw at the site.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('record-audit-findings', this.flow.answers()),
    );
  }
}
