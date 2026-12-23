import { Component, computed, inject } from '@angular/core';
import { ListRequest } from '@marketplace/core/api/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectListAddress } from '@marketplace/core/navigation/data-access';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Permissions } from '@marketplace/core/permissions/util';
import { describePage } from '@marketplace/core/seo/data-access';
import {
  ListEmpty,
  ListOrder,
  ListPages,
  ListToolbar,
} from '@marketplace/core/tables/ui';
import { Button } from '@marketplace/design-system/button';
import { Icon } from '@marketplace/design-system/icon';
import {
  SegmentedControl,
  SegmentedOption,
} from '@marketplace/design-system/segmented-control';
import { VenueEventSkeleton } from '@marketplace/entities/venue-event/ui';
import { addDays, addMonths, toDay } from '@marketplace/toolkit/dates';
import { EventsStore } from '@marketplace/venues/events/data-access';
import { inTheWay } from '@marketplace/venues/events/util';
import { EventLine } from '../event-line/event-line';
import { EventsMonth } from '../events-month/events-month';

const ORDERS: readonly ListOrder[] = [
  { value: 'startsAt', label: 'Next first' },
  { value: '-startsAt', label: 'Last first' },
  { value: '-sold', label: 'Most sold first' },
  { value: 'title', label: 'By name' },
];
/** What somebody comes here for. The value is a filter for `status`. */
const VIEWS = [
  { value: '', label: 'To come' },
  { value: 'draft', label: 'Drafts' },
  { value: 'over,cancelled', label: 'Past' },
  { value: 'month', label: 'Calendar' },
];
const TO_COME = 'draft,announced,on-sale,paused';

/** Everything that is planned, as a list or as a month. */
@Component({
  selector: 'venues-events-page',
  imports: [
    Button,
    ErrorMessage,
    EventLine,
    EventsMonth,
    Icon,
    ListEmpty,
    ListPages,
    ListToolbar,
    MarketLink,
    PageHeading,
    PageLayout,
    SegmentedControl,
    SegmentedOption,
    Slot,
    TextPipe,
    VenueEventSkeleton,
  ],
  templateUrl: './events-page.html',
  styleUrl: './events-page.scss',
})
export class EventsPage {
  private readonly store = inject(EventsStore);
  private readonly permissions = inject(Permissions);
  protected readonly today = toDay(new Date());

  protected readonly address = injectListAddress({
    sort: 'startsAt',
    filters: ['view', 'month'],
    pageSize: 25,
  });
  protected readonly isMonth = computed(
    () => this.address.filters().view === 'month',
  );
  protected readonly month = computed(() => {
    const { month } = this.address.filters();
    return /^\d{4}-(0[1-9]|1[0-2])$/.test(month)
      ? month
      : this.today.slice(0, 7);
  });
  protected readonly list = this.store.list((): ListRequest => {
    if (this.isMonth()) {
      const first = `${this.month()}-01`;
      return {
        filters: { startsAt: `${first}..${addDays(addMonths(first, 1), -1)}` },
        sort: 'startsAt',
        pageSize: 100,
      };
    }
    return {
      ...this.address.request(),
      filters: { status: this.address.filters().view || TO_COME },
    };
  });
  protected readonly events = computed(() =>
    this.list.hasValue() ? this.list.value().items : [],
  );
  /** Two things in one hall at the same time. */
  protected readonly clashes = computed(
    () =>
      new Set(
        this.events()
          .filter(
            (event) =>
              event.status !== 'cancelled' &&
              inTheWay(event, this.events()).length,
          )
          .map(({ id }) => id),
      ),
  );
  protected readonly canManage = computed(() =>
    this.permissions.can('venues.events.manage'),
  );
  protected readonly orders = ORDERS;
  protected readonly views = VIEWS;

  constructor() {
    describePage(() => ({
      title: 'Events',
      description: 'Everything that is planned, on sale or over.',
      isPrivate: true,
    }));
  }
}
