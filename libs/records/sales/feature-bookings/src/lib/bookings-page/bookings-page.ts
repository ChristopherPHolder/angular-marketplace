import { Component, computed, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { Permissions } from '@marketplace/core/permissions/util';
import { Alert } from '@marketplace/design-system/alert';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectListAddress } from '@marketplace/core/navigation/data-access';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import {
  ListEmpty,
  ListFilters,
  ListPages,
  ListToolbar,
} from '@marketplace/core/tables/ui';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  BookingLoader,
  BookingRepository,
} from '@marketplace/entities/booking/data-access';
import {
  BOOKING_STATUSES,
  BookingDraft,
} from '@marketplace/entities/booking/model';
import { BookingWays, BookingRow } from '@marketplace/entities/booking/ui';

/** Every record of this kind: bookings. */
@Component({
  selector: 'records-bookings-page',
  imports: [
    Alert,
    BookingRow,
    BookingWays,
    ErrorMessage,
    ListEmpty,
    ListFilters,
    ListPages,
    ListToolbar,
    LoadingState,
    MarketLink,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './bookings-page.html',
  styleUrl: './bookings-page.scss',
})
export class BookingsPage {
  private readonly repository = inject(BookingRepository);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('records.sales.manage'),
  );
  protected readonly work = new Attempt(
    'That didn’t work for all of them. Try again in a moment.',
  );
  protected readonly address = injectListAddress({
    sort: 'startsAt',
    filters: ['status'],
  });
  protected readonly list = inject(BookingLoader).list(this.address.request);
  protected readonly orders = [{ value: 'startsAt', label: 'Usual order' }];
  protected readonly fields = [
    {
      name: 'status',
      label: 'Status',
      options: BOOKING_STATUSES,
      isMain: true,
    },
  ];

  constructor() {
    describePage(() => ({
      title: 'Bookings',
      description: 'Every record of this kind: bookings.',
      isPrivate: true,
    }));
  }

  protected async move(ids: readonly string[], status: string): Promise<void> {
    await this.work.run(() =>
      Promise.all(
        ids.map((id) =>
          this.repository.change(id, { status } as Partial<BookingDraft>),
        ),
      ),
    );
    this.list.reload();
  }
}
