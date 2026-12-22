import { Component, computed, inject, signal } from '@angular/core';
import { rowsIn } from '@marketplace/core/catalog/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Button } from '@marketplace/design-system/button';
import { Calendar } from '@marketplace/design-system/calendar';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { AvailabilityStore } from '@marketplace/listing/availability/data-access';
import {
  Day,
  DayRange,
  daysBetween,
  rangesOverlap,
  toDay,
} from '@marketplace/toolkit/dates';
import {
  AvailabilityCalendarOptions,
  readAvailabilityCalendarOptions,
} from '../availability-calendar-options';
import { AvailabilityCalendarSkeleton } from '../availability-calendar-skeleton/availability-calendar-skeleton';
import { AvailabilityCalendarStay } from '../availability-calendar-stay';

/** When it is free, for things people borrow, rent or book. */
@Component({
  selector: 'listing-availability-calendar-widget',
  imports: [
    AvailabilityCalendarSkeleton,
    Button,
    Calendar,
    DatePipe,
    EmptyState,
    ErrorMessage,
    MarketLink,
    TextPipe,
  ],
  templateUrl: './availability-calendar-widget.html',
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.375rem / 1.3 var(--font-heading);
      text-wrap: balance;
    }
    .chosen {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      align-items: center;
      gap: calc(var(--space) * 3);
      margin: calc(var(--space) * 4) 0 0;
      padding: calc(var(--space) * 3) calc(var(--space) * 4);
      border-radius: var(--radius);
      background: color-mix(
        in srgb,
        var(--color-primary) 10%,
        var(--color-surface)
      );
    }
    ul {
      margin: 0;
      padding: 0;
      list-style: none;
    }
    .both {
      display: flex;
      flex-wrap: wrap;
      gap: calc(var(--space) * 6);
    }
    ul {
      flex: 1 1 12rem;
    }
    li {
      padding-block: calc(var(--space) / 2);
    }
    .taken {
      color: var(--color-text-muted);
      text-decoration: line-through;
    }
    small {
      color: var(--color-text-muted);
    }
  `,
  host: { '[hidden]': `options.whenEmpty === 'hide' && (!listingId)` },
})
export class AvailabilityCalendarWidget {
  private readonly widget = injectWidget<AvailabilityCalendarOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(AvailabilityStore);
  private readonly market = inject(MarketStore);
  protected readonly listingId = this.widget.context['listingId'];
  protected readonly options = readAvailabilityCalendarOptions(
    this.widget.options,
  );
  protected readonly listing = this.store.listing(() => this.listingId);
  protected readonly language = computed(
    () => this.market.configuration().language,
  );
  protected readonly today = toDay(new Date());
  protected readonly taken = computed((): readonly DayRange[] =>
    this.listing.hasValue()
      ? rowsIn(this.listing.value()?.attributes[this.options.attribute]).map(
          ([from = '', to = from]) => ({ from, to }),
        )
      : [],
  );
  protected readonly isTaken = (day: Day): boolean =>
    this.taken().some(({ from, to }) => day >= from && day <= to);
  protected readonly stay = signal<AvailabilityCalendarStay | null>(null);
  protected readonly nights = computed(() => {
    const stay = this.stay();
    return stay?.to ? daysBetween(stay.from, stay.to) : 0;
  });

  /** The first press is the start, the second the end. Taken days can’t lie between. */
  protected pick(day: Day): void {
    const stay = this.stay();
    const isEnd =
      stay &&
      !stay.to &&
      day > stay.from &&
      !this.taken().some((taken) =>
        rangesOverlap(taken, { from: stay.from, to: day }),
      );
    this.stay.set(isEnd ? { from: stay.from, to: day } : { from: day, to: '' });
  }
}
