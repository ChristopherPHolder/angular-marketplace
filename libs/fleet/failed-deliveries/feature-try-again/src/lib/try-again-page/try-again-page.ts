import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { FailedDeliveriesStore } from '@marketplace/fleet/failed-deliveries/data-access';
import { STEPS } from '../try-again-steps';

/** Ask the buyer what would work before you pick a day. */
@Component({
  selector: 'fleet-try-again-page',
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
  templateUrl: './try-again-page.html',
})
export class TryAgainPage {
  private readonly store = inject(FailedDeliveriesStore);

  protected readonly flow = injectFormFlow(
    'fleet/failed-deliveries/try-again',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Try again',
      description: 'Ask the buyer what would work before you pick a day.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('try-again', this.flow.answers()),
    );
  }
}
