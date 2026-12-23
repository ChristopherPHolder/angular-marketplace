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
  ApiKeyLoader,
  ApiKeyRepository,
} from '@marketplace/entities/api-key/data-access';
import {
  API_KEY_STATUSES,
  ApiKeyDraft,
} from '@marketplace/entities/api-key/model';
import { ApiKeyWays, ApiKeyRow } from '@marketplace/entities/api-key/ui';

/** Every record of this kind: aPI keys. */
@Component({
  selector: 'records-api-keys-page',
  imports: [
    Alert,
    ApiKeyRow,
    ApiKeyWays,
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
  templateUrl: './api-keys-page.html',
  styleUrl: './api-keys-page.scss',
})
export class ApiKeysPage {
  private readonly repository = inject(ApiKeyRepository);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('records.technology.manage'),
  );
  protected readonly work = new Attempt(
    'That didn’t work for all of them. Try again in a moment.',
  );
  protected readonly address = injectListAddress({
    sort: '-createdAt',
    filters: ['status'],
  });
  protected readonly list = inject(ApiKeyLoader).list(this.address.request);
  protected readonly orders = [{ value: '-createdAt', label: 'Usual order' }];
  protected readonly fields = [
    {
      name: 'status',
      label: 'Status',
      options: API_KEY_STATUSES,
      isMain: true,
    },
  ];

  constructor() {
    describePage(() => ({
      title: 'API keys',
      description: 'Every record of this kind: aPI keys.',
      isPrivate: true,
    }));
  }

  protected async move(ids: readonly string[], status: string): Promise<void> {
    await this.work.run(() =>
      Promise.all(
        ids.map((id) =>
          this.repository.change(id, { status } as Partial<ApiKeyDraft>),
        ),
      ),
    );
    this.list.reload();
  }
}
