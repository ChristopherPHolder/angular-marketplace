import { Component, inject } from '@angular/core';
import { ReservesHoldsStore } from '@marketplace/commissions/reserves-holds/data-access';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { STEPS } from '../release-a-reserve-steps';

/** Give back what no longer needs holding. */
@Component({
  selector: 'commissions-release-a-reserve-page',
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
  templateUrl: './release-a-reserve-page.html',
})
export class ReleaseAReservePage {
  private readonly store = inject(ReservesHoldsStore);

  protected readonly flow = injectFormFlow(
    'commissions/reserves-holds/release-a-reserve',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Release a reserve',
      description: 'Give back what no longer needs holding.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('release-a-reserve', this.flow.answers()),
    );
  }
}
