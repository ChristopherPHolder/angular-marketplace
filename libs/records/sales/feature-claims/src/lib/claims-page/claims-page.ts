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
  ClaimLoader,
  ClaimRepository,
} from '@marketplace/entities/claim/data-access';
import { CLAIM_STATUSES, ClaimDraft } from '@marketplace/entities/claim/model';
import { ClaimWays, ClaimRow } from '@marketplace/entities/claim/ui';

/** Every record of this kind: claims. */
@Component({
  selector: 'records-claims-page',
  imports: [
    Alert,
    ClaimRow,
    ClaimWays,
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
  templateUrl: './claims-page.html',
  styleUrl: './claims-page.scss',
})
export class ClaimsPage {
  private readonly repository = inject(ClaimRepository);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('records.sales.manage'),
  );
  protected readonly work = new Attempt(
    'That didn’t work for all of them. Try again in a moment.',
  );
  protected readonly address = injectListAddress({
    sort: '-openedAt',
    filters: ['status'],
  });
  protected readonly list = inject(ClaimLoader).list(this.address.request);
  protected readonly orders = [{ value: '-openedAt', label: 'Usual order' }];
  protected readonly fields = [
    { name: 'status', label: 'Status', options: CLAIM_STATUSES, isMain: true },
  ];

  constructor() {
    describePage(() => ({
      title: 'Claims',
      description: 'Every record of this kind: claims.',
      isPrivate: true,
    }));
  }

  protected async move(ids: readonly string[], status: string): Promise<void> {
    await this.work.run(() =>
      Promise.all(
        ids.map((id) =>
          this.repository.change(id, { status } as Partial<ClaimDraft>),
        ),
      ),
    );
    this.list.reload();
  }
}
