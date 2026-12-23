import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { PickupsStore } from '@marketplace/shipping-desk/pickups/data-access';
import { STEPS } from '../change-a-pickup-window-steps';

/** When the dock isn’t ready. */
@Component({
  selector: 'shipping-desk-change-a-pickup-window-page',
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
  templateUrl: './change-a-pickup-window-page.html',
})
export class ChangeAPickupWindowPage {
  private readonly store = inject(PickupsStore);

  protected readonly flow = injectFormFlow(
    'shipping-desk/pickups/change-a-pickup-window',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Change a pickup window',
      description: 'When the dock isn’t ready.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('change-a-pickup-window', this.flow.answers()),
    );
  }
}
