import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { AuditsSupplierStore } from '@marketplace/quality/audits-supplier/data-access';
import { STEPS } from '../plan-a-supplier-audit-steps';

/** Choose who to visit and what to look at. */
@Component({
  selector: 'quality-plan-a-supplier-audit-page',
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
  templateUrl: './plan-a-supplier-audit-page.html',
})
export class PlanASupplierAuditPage {
  private readonly store = inject(AuditsSupplierStore);

  protected readonly flow = injectFormFlow(
    'quality/audits-supplier/plan-a-supplier-audit',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Plan a supplier audit',
      description: 'Choose who to visit and what to look at.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('plan-a-supplier-audit', this.flow.answers()),
    );
  }
}
