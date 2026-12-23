import { Component, inject } from '@angular/core';
import { ReservesHoldsStore } from '@marketplace/commissions/reserves-holds/data-access';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { STEPS } from '../set-a-reserve-steps';

/** Keep a share back where the risk is high. */
@Component({
  selector: 'commissions-set-a-reserve-page',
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
  templateUrl: './set-a-reserve-page.html',
})
export class SetAReservePage {
  private readonly store = inject(ReservesHoldsStore);

  protected readonly flow = injectFormFlow(
    'commissions/reserves-holds/set-a-reserve',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Set a reserve',
      description: 'Keep a share back where the risk is high.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('set-a-reserve', this.flow.answers()),
    );
  }
}
