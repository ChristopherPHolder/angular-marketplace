import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { ReceivingStore } from '@marketplace/returns-center/receiving/data-access';
import { STEPS } from '../flag-a-wrong-item-steps';

/** When the box holds something else. */
@Component({
  selector: 'returns-center-flag-a-wrong-item-page',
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
  templateUrl: './flag-a-wrong-item-page.html',
})
export class FlagAWrongItemPage {
  private readonly store = inject(ReceivingStore);

  protected readonly flow = injectFormFlow(
    'returns-center/receiving/flag-a-wrong-item',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Flag a wrong item',
      description: 'When the box holds something else.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('flag-a-wrong-item', this.flow.answers()),
    );
  }
}
