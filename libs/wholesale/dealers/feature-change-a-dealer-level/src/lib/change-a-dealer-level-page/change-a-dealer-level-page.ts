import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { DealersStore } from '@marketplace/wholesale/dealers/data-access';
import { STEPS } from '../change-a-dealer-level-steps';

/** A level decides discounts, so say why it changes. */
@Component({
  selector: 'wholesale-change-a-dealer-level-page',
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
  templateUrl: './change-a-dealer-level-page.html',
})
export class ChangeADealerLevelPage {
  private readonly store = inject(DealersStore);

  protected readonly flow = injectFormFlow(
    'wholesale/dealers/change-a-dealer-level',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Change a dealer level',
      description: 'A level decides discounts, so say why it changes.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('change-a-dealer-level', this.flow.answers()),
    );
  }
}
