import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { PartsOnVanStore } from '@marketplace/field-service/parts-on-van/data-access';
import { STEPS } from '../transfer-parts-steps';

/** Pass parts from one van to another. */
@Component({
  selector: 'field-service-transfer-parts-page',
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
  templateUrl: './transfer-parts-page.html',
})
export class TransferPartsPage {
  private readonly store = inject(PartsOnVanStore);

  protected readonly flow = injectFormFlow(
    'field-service/parts-on-van/transfer-parts',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Transfer parts',
      description: 'Pass parts from one van to another.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('transfer-parts', this.flow.answers()),
    );
  }
}
