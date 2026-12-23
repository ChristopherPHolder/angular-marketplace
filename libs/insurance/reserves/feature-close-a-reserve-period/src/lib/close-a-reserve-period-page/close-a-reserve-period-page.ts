import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { ReservesStore } from '@marketplace/insurance/reserves/data-access';
import { STEPS } from '../close-a-reserve-period-steps';

/** Freeze the figures for the books. */
@Component({
  selector: 'insurance-close-a-reserve-period-page',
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
  templateUrl: './close-a-reserve-period-page.html',
})
export class CloseAReservePeriodPage {
  private readonly store = inject(ReservesStore);

  protected readonly flow = injectFormFlow(
    'insurance/reserves/close-a-reserve-period',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Close a reserve period',
      description: 'Freeze the figures for the books.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('close-a-reserve-period', this.flow.answers()),
    );
  }
}
