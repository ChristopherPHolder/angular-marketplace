import { Component, computed, inject, signal } from '@angular/core';
import { keepShowing } from '@marketplace/core/api/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectListAddress } from '@marketplace/core/navigation/data-access';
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
import { Select } from '@marketplace/design-system/select';
import { VENUE_STATUSES } from '@marketplace/entities/venue/model';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { HallsStore } from '@marketplace/venues/halls/data-access';
import { HallEntry } from '../hall-entry/hall-entry';
import { NewHall } from '../new-hall/new-hall';

const ORDERS: readonly ListOrder[] = [
  { value: 'name', label: 'By name' },
  { value: '-capacity', label: 'Largest first' },
  { value: 'capacity', label: 'Smallest first' },
  { value: '-updatedAt', label: 'Changed last' },
];
/** What people ask for on the phone: does a party of so many fit? */
const SIZES = [
  { value: '', label: 'Any size' },
  { value: '100..', label: 'Room for 100 or more' },
  { value: '300..', label: 'Room for 300 or more' },
  { value: '1000..', label: 'Room for 1000 or more' },
];

/** Every hall of the house, seen from above. */
@Component({
  selector: 'venues-halls-page',
  imports: [
    Button,
    ErrorMessage,
    HallEntry,
    Icon,
    ListEmpty,
    ListPages,
    ListToolbar,
    NewHall,
    PageHeading,
    PageLayout,
    SegmentedControl,
    SegmentedOption,
    Select,
    Slot,
    TextPipe,
    LoadingState,
  ],
  templateUrl: './halls-page.html',
  styleUrl: './halls-page.scss',
})
export class HallsPage {
  private readonly store = inject(HallsStore);
  private readonly permissions = inject(Permissions);

  protected readonly address = injectListAddress({
    sort: 'name',
    filters: ['status', 'capacity'],
    pageSize: 12,
  });
  protected readonly list = keepShowing(this.store.list(this.address.request));
  private readonly events = this.store.upcoming();
  /** What is on next in each hall. The first one found is the next one. */
  protected readonly next = computed(() => {
    const events = this.events.hasValue() ? this.events.value().items : [];
    return new Map(
      [...events].reverse().map((event) => [event.venueId, event]),
    );
  });
  protected readonly canManage = computed(() =>
    this.permissions.can('venues.halls.manage'),
  );
  protected readonly isAdding = signal(false);
  protected readonly orders = ORDERS;
  protected readonly sizes = SIZES;
  protected readonly statuses = [
    { value: '', label: 'All' },
    ...VENUE_STATUSES,
  ];

  constructor() {
    describePage(() => ({
      title: 'Halls',
      description: 'Every hall, with its places and what is on there.',
      isPrivate: true,
    }));
  }
}
