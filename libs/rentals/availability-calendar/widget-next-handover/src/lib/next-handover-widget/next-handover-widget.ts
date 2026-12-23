import {
  Component,
  DestroyRef,
  afterNextRender,
  computed,
  inject,
  signal,
} from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { Link } from '@marketplace/design-system/link';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { BookingTitlePipe } from '@marketplace/entities/booking/ui';
import { AvailabilityCalendarStore } from '@marketplace/rentals/availability-calendar/data-access';
import {
  NextHandoverOptions,
  readNextHandoverOptions,
} from '../next-handover-options';
import { timeUntil } from '../time-left';

/** How long until the next booked asset is handed over. */
@Component({
  selector: 'rentals-next-handover-widget',
  imports: [
    BookingTitlePipe,
    EmptyState,
    ErrorMessage,
    Link,
    LoadingState,
    MarketLink,
    NumberPipe,
    TextPipe,
  ],
  templateUrl: './next-handover-widget.html',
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
    .boxes {
      display: flex;
      gap: calc(var(--space) * 3);
    }
    .boxes span {
      display: grid;
      justify-items: center;
      min-inline-size: 4.5rem;
      padding: calc(var(--space) * 3);
      border-radius: var(--radius);
      background: var(--color-surface);
      box-shadow: inset 0 0 0 1px var(--color-border);
      font-size: 0.8125rem;
    }
    .boxes b {
      font: 700 1.75rem / 1.1 var(--font-heading);
      font-variant-numeric: tabular-nums;
    }
    .name {
      margin: 0 0 calc(var(--space) * 3);
      font-weight: 600;
    }
    a {
      display: inline-block;
      margin-block-start: calc(var(--space) * 3);
      color: var(--color-text-muted);
    }
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && ((bookings.hasValue() && !next()))`,
  },
})
export class NextHandoverWidget {
  private readonly widget = injectWidget<NextHandoverOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(AvailabilityCalendarStore);
  protected readonly options = readNextHandoverOptions(this.widget.options);
  protected readonly bookings = this.store.list(() => ({
    sort: 'startsAt',
    filters: { status: 'confirmed' },
    pageSize: 50,
  }));
  /** The first one that hasn’t started yet. */
  protected readonly next = computed(() =>
    (this.bookings.hasValue() ? (this.bookings.value()?.items ?? []) : []).find(
      (one) => Date.parse(one.startsAt ?? '') > Date.now(),
    ),
  );
  private readonly now = signal(Date.now());
  protected readonly time = computed(() =>
    timeUntil(this.next()?.startsAt, this.now()),
  );

  constructor() {
    const destroyed = inject(DestroyRef);
    // Only in the browser: the server has nobody to show a clock to.
    afterNextRender(() => {
      const timer = setInterval(() => this.now.set(Date.now()), 20_000);
      destroyed.onDestroy(() => clearInterval(timer));
    });
  }
}
