import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { EquipmentStore } from '@marketplace/facilities/equipment/data-access';
import { STEPS } from '../transfer-equipment-steps';

/** Move a machine to another room or site. */
@Component({
  selector: 'facilities-transfer-equipment-page',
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
  templateUrl: './transfer-equipment-page.html',
})
export class TransferEquipmentPage {
  private readonly store = inject(EquipmentStore);

  protected readonly flow = injectFormFlow(
    'facilities/equipment/transfer-equipment',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Transfer equipment',
      description: 'Move a machine to another room or site.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('transfer-equipment', this.flow.answers()),
    );
  }
}
