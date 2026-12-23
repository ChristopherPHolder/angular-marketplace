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
  StoreLoader,
  StoreRepository,
} from '@marketplace/entities/store/data-access';
import { STORE_STATUSES, StoreDraft } from '@marketplace/entities/store/model';
import { StoreWays, StoreRow } from '@marketplace/entities/store/ui';

/** Every record of this kind: stores. */
@Component({
  selector: 'records-stores-page',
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
    StoreRow,
    StoreWays,
    TextPipe,
  ],
  templateUrl: './stores-page.html',
  styleUrl: './stores-page.scss',
})
export class StoresPage {
  private readonly repository = inject(StoreRepository);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('records.logistics.manage'),
  );
  protected readonly work = new Attempt(
    'That didn’t work for all of them. Try again in a moment.',
  );
  protected readonly address = injectListAddress({
    sort: 'name',
    filters: ['status'],
  });
  protected readonly list = inject(StoreLoader).list(this.address.request);
  protected readonly orders = [{ value: 'name', label: 'Usual order' }];
  protected readonly fields = [
    { name: 'status', label: 'Status', options: STORE_STATUSES, isMain: true },
  ];

  constructor() {
    describePage(() => ({
      title: 'Stores',
      description: 'Every record of this kind: stores.',
      isPrivate: true,
    }));
  }

  protected async move(ids: readonly string[], status: string): Promise<void> {
    await this.work.run(() =>
      Promise.all(
        ids.map((id) =>
          this.repository.change(id, { status } as Partial<StoreDraft>),
        ),
      ),
    );
    this.list.reload();
  }
}
