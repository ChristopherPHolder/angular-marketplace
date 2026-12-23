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
  StoragePlaceLoader,
  StoragePlaceRepository,
} from '@marketplace/entities/storage-place/data-access';
import {
  STORAGE_PLACE_STATUSES,
  StoragePlaceDraft,
} from '@marketplace/entities/storage-place/model';
import {
  StoragePlaceWays,
  StoragePlaceRow,
} from '@marketplace/entities/storage-place/ui';

/** Every record of this kind: storage places. */
@Component({
  selector: 'records-storage-places-page',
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
    StoragePlaceRow,
    StoragePlaceWays,
    TextPipe,
  ],
  templateUrl: './storage-places-page.html',
  styleUrl: './storage-places-page.scss',
})
export class StoragePlacesPage {
  private readonly repository = inject(StoragePlaceRepository);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('records.stock.manage'),
  );
  protected readonly work = new Attempt(
    'That didn’t work for all of them. Try again in a moment.',
  );
  protected readonly address = injectListAddress({
    sort: 'code',
    filters: ['status'],
  });
  protected readonly list = inject(StoragePlaceLoader).list(
    this.address.request,
  );
  protected readonly orders = [{ value: 'code', label: 'Usual order' }];
  protected readonly fields = [
    {
      name: 'status',
      label: 'Status',
      options: STORAGE_PLACE_STATUSES,
      isMain: true,
    },
  ];

  constructor() {
    describePage(() => ({
      title: 'Storage places',
      description: 'Every record of this kind: storage places.',
      isPrivate: true,
    }));
  }

  protected async move(ids: readonly string[], status: string): Promise<void> {
    await this.work.run(() =>
      Promise.all(
        ids.map((id) =>
          this.repository.change(id, { status } as Partial<StoragePlaceDraft>),
        ),
      ),
    );
    this.list.reload();
  }
}
