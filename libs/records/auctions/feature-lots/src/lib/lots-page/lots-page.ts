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
  LotLoader,
  LotRepository,
} from '@marketplace/entities/lot/data-access';
import { LOT_STATUSES, LotDraft } from '@marketplace/entities/lot/model';
import { LotWays, LotRow } from '@marketplace/entities/lot/ui';

/** Every record of this kind: lots. */
@Component({
  selector: 'records-lots-page',
  imports: [
    Alert,
    ErrorMessage,
    ListEmpty,
    ListFilters,
    ListPages,
    ListToolbar,
    LoadingState,
    LotRow,
    LotWays,
    MarketLink,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './lots-page.html',
  styleUrl: './lots-page.scss',
})
export class LotsPage {
  private readonly repository = inject(LotRepository);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('records.auctions.manage'),
  );
  protected readonly work = new Attempt(
    'That didn’t work for all of them. Try again in a moment.',
  );
  protected readonly address = injectListAddress({
    sort: 'number',
    filters: ['status'],
  });
  protected readonly list = inject(LotLoader).list(this.address.request);
  protected readonly orders = [{ value: 'number', label: 'Usual order' }];
  protected readonly fields = [
    { name: 'status', label: 'Status', options: LOT_STATUSES, isMain: true },
  ];

  constructor() {
    describePage(() => ({
      title: 'Lots',
      description: 'Every record of this kind: lots.',
      isPrivate: true,
    }));
  }

  protected async move(ids: readonly string[], status: string): Promise<void> {
    await this.work.run(() =>
      Promise.all(
        ids.map((id) =>
          this.repository.change(id, { status } as Partial<LotDraft>),
        ),
      ),
    );
    this.list.reload();
  }
}
