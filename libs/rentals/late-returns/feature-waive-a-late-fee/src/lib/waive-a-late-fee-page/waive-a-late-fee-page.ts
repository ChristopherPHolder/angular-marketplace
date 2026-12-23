import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { LateReturnsStore } from '@marketplace/rentals/late-returns/data-access';
import { STEPS } from '../waive-a-late-fee-steps';

/** Let it go when there was a good reason. */
@Component({
  selector: 'rentals-waive-a-late-fee-page',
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
  templateUrl: './waive-a-late-fee-page.html',
})
export class WaiveALateFeePage {
  private readonly store = inject(LateReturnsStore);

  protected readonly flow = injectFormFlow(
    'rentals/late-returns/waive-a-late-fee',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Waive a late fee',
      description: 'Let it go when there was a good reason.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('waive-a-late-fee', this.flow.answers()),
    );
  }
}
