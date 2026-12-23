import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { HomeStore } from '@marketplace/wholesale/home/data-access';
import { STEPS } from '../release-held-orders-steps';

/**
 * Orders stopped for credit or missing data move on once somebody takes
 * responsibility.
 */
@Component({
  selector: 'wholesale-release-held-orders-page',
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
  templateUrl: './release-held-orders-page.html',
})
export class ReleaseHeldOrdersPage {
  private readonly store = inject(HomeStore);

  /** What it is about, from the address: `?orderId=demo:4`. */
  readonly orderId = input<string>();

  protected readonly flow = injectFormFlow(
    'wholesale/home/release-held-orders',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Release held orders',
      description:
        'Orders stopped for credit or missing data move on once somebody takes responsibility.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send(
        'release-held-orders',
        this.flow.answers(),
        this.orderId(),
      ),
    );
  }
}
