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
  CatalogLoader,
  CatalogRepository,
} from '@marketplace/entities/catalog/data-access';
import {
  CATALOG_STATUSES,
  CatalogDraft,
} from '@marketplace/entities/catalog/model';
import { CatalogWays, CatalogRow } from '@marketplace/entities/catalog/ui';

/** Every record of this kind: catalogs. */
@Component({
  selector: 'records-catalogs-page',
  imports: [
    Alert,
    CatalogRow,
    CatalogWays,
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
  templateUrl: './catalogs-page.html',
  styleUrl: './catalogs-page.scss',
})
export class CatalogsPage {
  private readonly repository = inject(CatalogRepository);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('records.catalog.manage'),
  );
  protected readonly work = new Attempt(
    'That didn’t work for all of them. Try again in a moment.',
  );
  protected readonly address = injectListAddress({
    sort: 'name',
    filters: ['status'],
  });
  protected readonly list = inject(CatalogLoader).list(this.address.request);
  protected readonly orders = [{ value: 'name', label: 'Usual order' }];
  protected readonly fields = [
    {
      name: 'status',
      label: 'Status',
      options: CATALOG_STATUSES,
      isMain: true,
    },
  ];

  constructor() {
    describePage(() => ({
      title: 'Catalogs',
      description: 'Every record of this kind: catalogs.',
      isPrivate: true,
    }));
  }

  protected async move(ids: readonly string[], status: string): Promise<void> {
    await this.work.run(() =>
      Promise.all(
        ids.map((id) =>
          this.repository.change(id, { status } as Partial<CatalogDraft>),
        ),
      ),
    );
    this.list.reload();
  }
}
