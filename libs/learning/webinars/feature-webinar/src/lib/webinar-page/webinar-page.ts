import { Component, computed, inject } from '@angular/core';
import { ActionsMenu } from '@marketplace/core/actions/ui';
import { LoadFailure } from '@marketplace/core/errors/ui';
import {
  Arrangement,
  Each,
  PageLayout,
  RecordHeading,
  Slot,
} from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectRouteId } from '@marketplace/core/navigation/data-access';
import { Moment, Moments } from '@marketplace/core/processes/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { bookingTitle } from '@marketplace/entities/booking/model';
import {
  BookingHighlight,
  BookingInspector,
  BookingLabel,
  BookingTile,
  BookingTitlePipe,
} from '@marketplace/entities/booking/ui';
import { WebinarsStore } from '@marketplace/learning/webinars/data-access';
import { WebinarPageFacts } from '../webinar-page-facts/webinar-page-facts';
import { WebinarPageStory } from '../webinar-page-story/webinar-page-story';

/** When it starts, who speaks and what to prepare. */
@Component({
  selector: 'learning-webinar-page',
  imports: [
    ActionsMenu,
    Arrangement,
    BookingHighlight,
    BookingInspector,
    BookingLabel,
    BookingTile,
    BookingTitlePipe,
    Each,
    LoadFailure,
    LoadingState,
    Moments,
    PageLayout,
    RecordHeading,
    Slot,
    TextPipe,
    WebinarPageFacts,
    WebinarPageStory,
  ],
  templateUrl: './webinar-page.html',
  styles: `
    section {
      margin-block-start: calc(var(--space) * 8);
    }
    section:first-child {
      margin-block-start: 0;
    }
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
  `,
})
export class WebinarPage {
  private readonly store = inject(WebinarsStore);

  protected readonly id = injectRouteId();
  protected readonly booking = this.store.booking(this.id);
  private readonly around = this.store.bookings(() => ({ pageSize: 5 }));
  protected readonly others = computed(() =>
    this.around.hasValue()
      ? this.around.value().items.filter(({ id }) => id !== this.id())
      : [],
  );

  protected readonly moments = computed((): readonly Moment[] => {
    const booking = this.booking.hasValue() ? this.booking.value() : undefined;
    return [
      { label: 'Starts', at: booking?.startsAt },
      { label: 'Ends', at: booking?.endsAt },
      { label: 'Booked', at: booking?.bookedAt },
    ];
  });

  constructor() {
    describePage(() => {
      const booking = this.booking.hasValue()
        ? this.booking.value()
        : undefined;
      return {
        title: booking ? bookingTitle(booking) : 'Webinar',
        description: booking?.note,
        isPrivate: true,
      };
    });
  }
}
