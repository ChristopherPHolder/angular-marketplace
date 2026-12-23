import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { ReservesStore } from '@marketplace/insurance/reserves/data-access';
import { STEPS } from '../adjust-a-reserve-steps';

/** Keep the estimate honest as facts arrive. */
@Component({
  selector: 'insurance-adjust-a-reserve-page',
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
  templateUrl: './adjust-a-reserve-page.html',
})
export class AdjustAReservePage {
  private readonly store = inject(ReservesStore);

  protected readonly flow = injectFormFlow(
    'insurance/reserves/adjust-a-reserve',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Adjust a reserve',
      description: 'Keep the estimate honest as facts arrive.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('adjust-a-reserve', this.flow.answers()),
    );
  }
}
