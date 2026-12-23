import { Component, computed, inject } from '@angular/core';
import { ActionsMenu } from '@marketplace/core/actions/ui';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import {
  Arrangement,
  Each,
  PageLayout,
  RecordHeading,
  Slot,
} from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectRouteId } from '@marketplace/core/navigation/data-access';
import { Moment, Moments, NextSteps } from '@marketplace/core/processes/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  Booking,
  BookingStatus,
  bookingTitle,
} from '@marketplace/entities/booking/model';
import {
  BookingHighlight,
  BookingInspector,
  BookingLabel,
  BookingTile,
  BookingTitlePipe,
} from '@marketplace/entities/booking/ui';
import { AvailabilityCalendarStore } from '@marketplace/rentals/availability-calendar/data-access';
import { ReservationPageFacts } from '../reservation-page-facts/reservation-page-facts';
import { ReservationPageStory } from '../reservation-page-story/reservation-page-story';

/** Who booked, for which days, and what they pay. */
@Component({
  selector: 'rentals-reservation-page',
  imports: [
    ActionsMenu,
    Alert,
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
    NextSteps,
    PageLayout,
    RecordHeading,
    ReservationPageFacts,
    ReservationPageStory,
    Slot,
    TextPipe,
  ],
  templateUrl: './reservation-page.html',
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
export class ReservationPage {
  private readonly store = inject(AvailabilityCalendarStore);

  protected readonly saving = new Attempt();

  protected readonly id = injectRouteId();
  protected readonly booking = this.store.one(this.id);
  private readonly around = this.store.list(() => ({ pageSize: 5 }));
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
  protected readonly steps = computed(() =>
    this.booking.hasValue() ? this.store.steps(this.booking.value()) : [],
  );
  protected readonly moving = new Attempt();

  constructor() {
    describePage(() => {
      const booking = this.booking.hasValue()
        ? this.booking.value()
        : undefined;
      return {
        title: booking ? bookingTitle(booking) : 'Reservation',
        description: booking?.note,
        isPrivate: true,
      };
    });
  }

  protected async move(status: BookingStatus): Promise<void> {
    const booking = this.booking.value();
    if (!booking) return;
    await this.moving.run(async () =>
      this.booking.set(await this.store.move(booking, status)),
    );
  }
  protected async save(changes: Partial<Booking>): Promise<void> {
    const booking = this.booking.value();
    if (!booking) return;
    await this.saving.run(async () =>
      this.booking.set(await this.store.change(booking.id, changes)),
    );
  }
}
