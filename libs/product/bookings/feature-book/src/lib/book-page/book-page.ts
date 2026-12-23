import { Component, inject, input, signal } from '@angular/core';
import { MarketStore } from '@marketplace/core/configuration/util';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Session } from '@marketplace/core/session/util';
import { Button } from '@marketplace/design-system/button';
import { BookingsStore } from '@marketplace/product/bookings/data-access';
import { STEPS } from '../book-steps';
import { bookingDraftFrom } from '../booking-draft';

/** Choose when, and for how many. */
@Component({
  selector: 'product-book-page',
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
  templateUrl: './book-page.html',
})
export class BookPage {
  private readonly store = inject(BookingsStore);
  private readonly session = inject(Session);
  private readonly market = inject(MarketStore);

  /** What it is about, from the address: `?listingId=demo:4`. */
  readonly listingId = input<string>();

  protected readonly flow = injectFormFlow('product/bookings/book', STEPS);
  protected readonly createdId = signal('');

  constructor() {
    describePage(() => ({
      title: 'Book',
      description: 'Choose when, and for how many.',
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(async () => {
      const draft = bookingDraftFrom(this.flow.answers(), {
        listingId: this.listingId() ?? '',
        personId: this.session.user()?.id ?? '',
        currency: this.market.configuration().currency,
      });
      const { id } = await this.store.book(draft);
      this.createdId.set(id);
    });
  }
}
