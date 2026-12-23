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
  CoverLoader,
  CoverRepository,
} from '@marketplace/entities/cover/data-access';
import { COVER_STATUSES, CoverDraft } from '@marketplace/entities/cover/model';
import { CoverWays, CoverRow } from '@marketplace/entities/cover/ui';

/** Every record of this kind: covers. */
@Component({
  selector: 'records-covers-page',
  imports: [
    Alert,
    CoverRow,
    CoverWays,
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
  templateUrl: './covers-page.html',
  styleUrl: './covers-page.scss',
})
export class CoversPage {
  private readonly repository = inject(CoverRepository);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('records.money.manage'),
  );
  protected readonly work = new Attempt(
    'That didn’t work for all of them. Try again in a moment.',
  );
  protected readonly address = injectListAddress({
    sort: 'endsAt',
    filters: ['status'],
  });
  protected readonly list = inject(CoverLoader).list(this.address.request);
  protected readonly orders = [{ value: 'endsAt', label: 'Usual order' }];
  protected readonly fields = [
    { name: 'status', label: 'Status', options: COVER_STATUSES, isMain: true },
  ];

  constructor() {
    describePage(() => ({
      title: 'Covers',
      description: 'Every record of this kind: covers.',
      isPrivate: true,
    }));
  }

  protected async move(ids: readonly string[], status: string): Promise<void> {
    await this.work.run(() =>
      Promise.all(
        ids.map((id) =>
          this.repository.change(id, { status } as Partial<CoverDraft>),
        ),
      ),
    );
    this.list.reload();
  }
}
