import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { DealDeskStore } from '@marketplace/quoting/deal-desk/data-access';
import { STEPS } from '../decide-on-a-deal-steps';

/** Approve, change or refuse. */
@Component({
  selector: 'quoting-decide-on-a-deal-page',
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
  templateUrl: './decide-on-a-deal-page.html',
})
export class DecideOnADealPage {
  private readonly store = inject(DealDeskStore);

  protected readonly flow = injectFormFlow(
    'quoting/deal-desk/decide-on-a-deal',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Decide on a deal',
      description: 'Approve, change or refuse.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('decide-on-a-deal', this.flow.answers()),
    );
  }
}
