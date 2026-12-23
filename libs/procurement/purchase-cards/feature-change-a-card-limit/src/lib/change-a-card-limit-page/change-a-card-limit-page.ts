import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { PurchaseCardsStore } from '@marketplace/procurement/purchase-cards/data-access';
import { STEPS } from '../change-a-card-limit-steps';

/** Raise or lower what a card may spend. */
@Component({
  selector: 'procurement-change-a-card-limit-page',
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
  templateUrl: './change-a-card-limit-page.html',
})
export class ChangeACardLimitPage {
  private readonly store = inject(PurchaseCardsStore);

  /** What it is about, from the address: `?userId=demo:4`. */
  readonly userId = input<string>();

  protected readonly flow = injectFormFlow(
    'procurement/purchase-cards/change-a-card-limit',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Change a card limit',
      description: 'Raise or lower what a card may spend.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send(
        'change-a-card-limit',
        this.flow.answers(),
        this.userId(),
      ),
    );
  }
}
