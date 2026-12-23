import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { SupplierCollaborationStore } from '@marketplace/planning/supplier-collaboration/data-access';
import { STEPS } from '../record-a-supplier-commitment-steps';

/** Note what a supplier agreed to deliver. */
@Component({
  selector: 'planning-record-a-supplier-commitment-page',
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
  templateUrl: './record-a-supplier-commitment-page.html',
})
export class RecordASupplierCommitmentPage {
  private readonly store = inject(SupplierCollaborationStore);

  protected readonly flow = injectFormFlow(
    'planning/supplier-collaboration/record-a-supplier-commitment',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Record a supplier commitment',
      description: 'Note what a supplier agreed to deliver.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('record-a-supplier-commitment', this.flow.answers()),
    );
  }
}
