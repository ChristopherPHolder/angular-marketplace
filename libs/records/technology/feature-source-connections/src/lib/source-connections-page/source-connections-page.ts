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
  SourceConnectionLoader,
  SourceConnectionRepository,
} from '@marketplace/entities/source-connection/data-access';
import {
  SOURCE_CONNECTION_STATUSES,
  SourceConnectionDraft,
} from '@marketplace/entities/source-connection/model';
import {
  SourceConnectionWays,
  SourceConnectionRow,
} from '@marketplace/entities/source-connection/ui';

/** Every record of this kind: connected sources. */
@Component({
  selector: 'records-source-connections-page',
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
    SourceConnectionRow,
    SourceConnectionWays,
    TextPipe,
  ],
  templateUrl: './source-connections-page.html',
  styleUrl: './source-connections-page.scss',
})
export class SourceConnectionsPage {
  private readonly repository = inject(SourceConnectionRepository);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('records.technology.manage'),
  );
  protected readonly work = new Attempt(
    'That didn’t work for all of them. Try again in a moment.',
  );
  protected readonly address = injectListAddress({
    sort: 'name',
    filters: ['status'],
  });
  protected readonly list = inject(SourceConnectionLoader).list(
    this.address.request,
  );
  protected readonly orders = [{ value: 'name', label: 'Usual order' }];
  protected readonly fields = [
    {
      name: 'status',
      label: 'Status',
      options: SOURCE_CONNECTION_STATUSES,
      isMain: true,
    },
  ];

  constructor() {
    describePage(() => ({
      title: 'Connected sources',
      description: 'Every record of this kind: connected sources.',
      isPrivate: true,
    }));
  }

  protected async move(ids: readonly string[], status: string): Promise<void> {
    await this.work.run(() =>
      Promise.all(
        ids.map((id) =>
          this.repository.change(id, {
            status,
          } as Partial<SourceConnectionDraft>),
        ),
      ),
    );
    this.list.reload();
  }
}
