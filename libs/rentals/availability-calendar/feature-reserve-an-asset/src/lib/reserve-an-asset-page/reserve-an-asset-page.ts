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
import { AvailabilityCalendarStore } from '@marketplace/rentals/availability-calendar/data-access';
import { bookingDraftFrom } from '../booking-draft';
import { STEPS } from '../reserve-an-asset-steps';

/** Hold something for the days you need it. */
@Component({
  selector: 'rentals-reserve-an-asset-page',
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
  templateUrl: './reserve-an-asset-page.html',
})
export class ReserveAnAssetPage {
  private readonly store = inject(AvailabilityCalendarStore);
  private readonly session = inject(Session);
  private readonly market = inject(MarketStore);

  /** What it is about, from the address: `?listingId=demo:4`. */
  readonly listingId = input<string>();

  protected readonly flow = injectFormFlow(
    'rentals/availability-calendar/reserve-an-asset',
    STEPS,
  );
  protected readonly createdId = signal('');

  constructor() {
    describePage(() => ({
      title: 'Reserve an asset',
      description: 'Hold something for the days you need it.',
      isPrivate: true,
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
