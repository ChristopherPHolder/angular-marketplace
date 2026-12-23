import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { ProductRecallsStore } from '@marketplace/trust-safety/product-recalls/data-access';
import { STEPS } from '../notify-affected-buyers-steps';

/** Reach people who already have the product at home. */
@Component({
  selector: 'trust-safety-notify-affected-buyers-page',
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
  templateUrl: './notify-affected-buyers-page.html',
})
export class NotifyAffectedBuyersPage {
  private readonly store = inject(ProductRecallsStore);

  /** What it is about, from the address: `?listingId=demo:4`. */
  readonly listingId = input<string>();

  protected readonly flow = injectFormFlow(
    'trust-safety/product-recalls/notify-affected-buyers',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Notify affected buyers',
      description: 'Reach people who already have the product at home.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send(
        'notify-affected-buyers',
        this.flow.answers(),
        this.listingId(),
      ),
    );
  }
}
