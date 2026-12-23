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
  VenueLoader,
  VenueRepository,
} from '@marketplace/entities/venue/data-access';
import { VENUE_STATUSES, VenueDraft } from '@marketplace/entities/venue/model';
import { VenueWays, VenueRow } from '@marketplace/entities/venue/ui';

/** Every record of this kind: halls. */
@Component({
  selector: 'records-venues-page',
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
    VenueRow,
    VenueWays,
  ],
  templateUrl: './venues-page.html',
  styleUrl: './venues-page.scss',
})
export class VenuesPage {
  private readonly repository = inject(VenueRepository);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('records.auctions.manage'),
  );
  protected readonly work = new Attempt(
    'That didn’t work for all of them. Try again in a moment.',
  );
  protected readonly address = injectListAddress({
    sort: 'name',
    filters: ['status'],
  });
  protected readonly list = inject(VenueLoader).list(this.address.request);
  protected readonly orders = [{ value: 'name', label: 'Usual order' }];
  protected readonly fields = [
    { name: 'status', label: 'Status', options: VENUE_STATUSES, isMain: true },
  ];

  constructor() {
    describePage(() => ({
      title: 'Halls',
      description: 'Every record of this kind: halls.',
      isPrivate: true,
    }));
  }

  protected async move(ids: readonly string[], status: string): Promise<void> {
    await this.work.run(() =>
      Promise.all(
        ids.map((id) =>
          this.repository.change(id, { status } as Partial<VenueDraft>),
        ),
      ),
    );
    this.list.reload();
  }
}
