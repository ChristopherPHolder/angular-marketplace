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
  RepairLoader,
  RepairRepository,
} from '@marketplace/entities/repair/data-access';
import {
  REPAIR_STATUSES,
  RepairDraft,
} from '@marketplace/entities/repair/model';
import { RepairWays, RepairRow } from '@marketplace/entities/repair/ui';

/** Every record of this kind: repairs. */
@Component({
  selector: 'records-repairs-page',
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
    RepairRow,
    RepairWays,
    Slot,
    TextPipe,
  ],
  templateUrl: './repairs-page.html',
  styleUrl: './repairs-page.scss',
})
export class RepairsPage {
  private readonly repository = inject(RepairRepository);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('records.logistics.manage'),
  );
  protected readonly work = new Attempt(
    'That didn’t work for all of them. Try again in a moment.',
  );
  protected readonly address = injectListAddress({
    sort: '-receivedAt',
    filters: ['status'],
  });
  protected readonly list = inject(RepairLoader).list(this.address.request);
  protected readonly orders = [{ value: '-receivedAt', label: 'Usual order' }];
  protected readonly fields = [
    { name: 'status', label: 'Status', options: REPAIR_STATUSES, isMain: true },
  ];

  constructor() {
    describePage(() => ({
      title: 'Repairs',
      description: 'Every record of this kind: repairs.',
      isPrivate: true,
    }));
  }

  protected async move(ids: readonly string[], status: string): Promise<void> {
    await this.work.run(() =>
      Promise.all(
        ids.map((id) =>
          this.repository.change(id, { status } as Partial<RepairDraft>),
        ),
      ),
    );
    this.list.reload();
  }
}
