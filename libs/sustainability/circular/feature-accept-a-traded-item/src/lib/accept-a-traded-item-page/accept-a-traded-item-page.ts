import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { CircularStore } from '@marketplace/sustainability/circular/data-access';
import { STEPS } from '../accept-a-traded-item-steps';

/** Check what arrived and give the credit. */
@Component({
  selector: 'sustainability-accept-a-traded-item-page',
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
  templateUrl: './accept-a-traded-item-page.html',
})
export class AcceptATradedItemPage {
  private readonly store = inject(CircularStore);

  /** What it is about, from the address: `?orderId=demo:4`. */
  readonly orderId = input<string>();

  protected readonly flow = injectFormFlow(
    'sustainability/circular/accept-a-traded-item',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Accept a traded item',
      description: 'Check what arrived and give the credit.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send(
        'accept-a-traded-item',
        this.flow.answers(),
        this.orderId(),
      ),
    );
  }
}
