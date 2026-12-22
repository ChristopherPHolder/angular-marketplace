import { Component, inject, input } from '@angular/core';
import { MarketStore } from '@marketplace/core/configuration/util';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Session } from '@marketplace/core/session/util';
import { Button } from '@marketplace/design-system/button';
import { ReservationsStore } from '@marketplace/purchase/reservations/data-access';
import { bookingDraftFrom } from '../booking-draft';
import { STEPS } from '../reserve-steps';

/** The seller holds it for you, and nobody else can buy it. */
@Component({
  selector: 'purchase-reserve-page',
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
  templateUrl: './reserve-page.html',
})
export class ReservePage {
  private readonly store = inject(ReservationsStore);
  private readonly session = inject(Session);
  private readonly market = inject(MarketStore);

  /** What it is about, from the address: `?listingId=demo:4`. */
  readonly listingId = input<string>();

  protected readonly flow = injectFormFlow(
    'purchase/reservations/reserve',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Reserve',
      description: 'The seller holds it for you, and nobody else can buy it.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    const draft = bookingDraftFrom(this.flow.answers(), {
      listingId: this.listingId() ?? '',
      personId: this.session.user()?.id ?? '',
      currency: this.market.configuration().currency,
    });
    return this.flow.send(() => this.store.book(draft));
  }
}
