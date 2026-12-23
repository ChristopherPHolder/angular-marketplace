import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { InventoryTargetsStore } from '@marketplace/planning/inventory-targets/data-access';
import { STEPS } from '../apply-targets-in-bulk-steps';

/** Set the same rule for a whole group of items. */
@Component({
  selector: 'planning-apply-targets-in-bulk-page',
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
  templateUrl: './apply-targets-in-bulk-page.html',
})
export class ApplyTargetsInBulkPage {
  private readonly store = inject(InventoryTargetsStore);

  protected readonly flow = injectFormFlow(
    'planning/inventory-targets/apply-targets-in-bulk',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Apply targets in bulk',
      description: 'Set the same rule for a whole group of items.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('apply-targets-in-bulk', this.flow.answers()),
    );
  }
}
