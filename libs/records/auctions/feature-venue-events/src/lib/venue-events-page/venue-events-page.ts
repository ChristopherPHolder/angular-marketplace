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
  VenueEventLoader,
  VenueEventRepository,
} from '@marketplace/entities/venue-event/data-access';
import {
  VENUE_EVENT_STATUSES,
  VenueEventDraft,
} from '@marketplace/entities/venue-event/model';
import {
  VenueEventWays,
  VenueEventRow,
} from '@marketplace/entities/venue-event/ui';

/** Every record of this kind: events. */
@Component({
  selector: 'records-venue-events-page',
  imports: [
    Alert,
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
    VenueEventRow,
    VenueEventWays,
  ],
  templateUrl: './venue-events-page.html',
  styleUrl: './venue-events-page.scss',
})
export class VenueEventsPage {
  private readonly repository = inject(VenueEventRepository);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('records.auctions.manage'),
  );
  protected readonly work = new Attempt(
    'That didn’t work for all of them. Try again in a moment.',
  );
  protected readonly address = injectListAddress({
    sort: 'startsAt',
    filters: ['status'],
  });
  protected readonly list = inject(VenueEventLoader).list(this.address.request);
  protected readonly orders = [{ value: 'startsAt', label: 'Usual order' }];
  protected readonly fields = [
    {
      name: 'status',
      label: 'Status',
      options: VENUE_EVENT_STATUSES,
      isMain: true,
    },
  ];

  constructor() {
    describePage(() => ({
      title: 'Events',
      description: 'Every record of this kind: events.',
      isPrivate: true,
    }));
  }

  protected async move(ids: readonly string[], status: string): Promise<void> {
    await this.work.run(() =>
      Promise.all(
        ids.map((id) =>
          this.repository.change(id, { status } as Partial<VenueEventDraft>),
        ),
      ),
    );
    this.list.reload();
  }
}
