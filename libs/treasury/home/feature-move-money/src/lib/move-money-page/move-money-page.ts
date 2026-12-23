import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { HomeStore } from '@marketplace/treasury/home/data-access';
import { STEPS } from '../move-money-steps';

/** Shift funds between our own accounts. */
@Component({
  selector: 'treasury-move-money-page',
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
  templateUrl: './move-money-page.html',
})
export class MoveMoneyPage {
  private readonly store = inject(HomeStore);

  protected readonly flow = injectFormFlow('treasury/home/move-money', STEPS);

  constructor() {
    describePage(() => ({
      title: 'Move money',
      description: 'Shift funds between our own accounts.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('move-money', this.flow.answers()),
    );
  }
}
