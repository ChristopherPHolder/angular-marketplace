import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { PreSeasonStore } from '@marketplace/wholesale/pre-season/data-access';
import { STEPS } from '../book-a-season-order-steps';

/** Order early and be served first. */
@Component({
  selector: 'wholesale-book-a-season-order-page',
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
  templateUrl: './book-a-season-order-page.html',
})
export class BookASeasonOrderPage {
  private readonly store = inject(PreSeasonStore);

  /** What it is about, from the address: `?orderId=demo:4`. */
  readonly orderId = input<string>();

  protected readonly flow = injectFormFlow(
    'wholesale/pre-season/book-a-season-order',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Book a season order',
      description: 'Order early and be served first.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send(
        'book-a-season-order',
        this.flow.answers(),
        this.orderId(),
      ),
    );
  }
}
