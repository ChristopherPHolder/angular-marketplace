import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Moment, Moments, StatusWay } from '@marketplace/core/processes/ui';
import { Link } from '@marketplace/design-system/link';
import {
  BOOKING_STATUSES,
  Booking,
  BookingStatus,
} from '@marketplace/entities/booking/model';
import { BookingTitlePipe } from '@marketplace/entities/booking/ui';

/** What happens now, in words. */
const NEXT: Readonly<Partial<Record<BookingStatus, string>>> = {
  requested: 'The seller still has to say yes.',
  confirmed:
    'Bring your ID, and take your time. You don’t have to decide there.',
};

/** Every state on its way, when it got there, and what happens next. */
@Component({
  selector: 'listing-viewing-reminder-full',
  imports: [BookingTitlePipe, Link, MarketLink, Moments, StatusWay, TextPipe],
  template: `<div class="head">
      <strong>{{ one() | bookingTitle }}</strong>
      <a dsLink [coreMarketLink]="'listing/viewings/viewing/' + one().id">{{
        'Change or cancel' | text
      }}</a>
    </div>
    <core-status-way
      [status]="one().status"
      [statuses]="statuses"
      [way]="way"
    />
    @if (next(); as words) {
      <p>{{ words | text }}</p>
    }
    <core-moments [moments]="moments()" />`,
  styles: `
    .head {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      gap: calc(var(--space) * 3);
      margin-block-end: calc(var(--space) * 3);
    }
    p {
      margin-block: calc(var(--space) * 3);
    }
  `,
})
export class ViewingReminderFull {
  readonly one = input.required<Booking>();

  protected readonly statuses = BOOKING_STATUSES;
  protected readonly way: readonly BookingStatus[] = [
    'requested',
    'confirmed',
    'completed',
  ];
  protected readonly next = computed(() => NEXT[this.one().status]);
  protected readonly moments = computed((): readonly Moment[] => [
    { label: 'Booked', at: this.one().bookedAt },
    { label: 'Viewing', at: this.one().startsAt },
  ]);
}
