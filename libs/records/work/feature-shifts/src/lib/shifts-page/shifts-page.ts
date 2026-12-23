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
  ShiftLoader,
  ShiftRepository,
} from '@marketplace/entities/shift/data-access';
import { SHIFT_STATUSES, ShiftDraft } from '@marketplace/entities/shift/model';
import { ShiftWays, ShiftRow } from '@marketplace/entities/shift/ui';

/** Every record of this kind: shifts. */
@Component({
  selector: 'records-shifts-page',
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
    ShiftRow,
    ShiftWays,
    Slot,
    TextPipe,
  ],
  templateUrl: './shifts-page.html',
  styleUrl: './shifts-page.scss',
})
export class ShiftsPage {
  private readonly repository = inject(ShiftRepository);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('records.work.manage'),
  );
  protected readonly work = new Attempt(
    'That didn’t work for all of them. Try again in a moment.',
  );
  protected readonly address = injectListAddress({
    sort: 'startsAt',
    filters: ['status'],
  });
  protected readonly list = inject(ShiftLoader).list(this.address.request);
  protected readonly orders = [{ value: 'startsAt', label: 'Usual order' }];
  protected readonly fields = [
    { name: 'status', label: 'Status', options: SHIFT_STATUSES, isMain: true },
  ];

  constructor() {
    describePage(() => ({
      title: 'Shifts',
      description: 'Every record of this kind: shifts.',
      isPrivate: true,
    }));
  }

  protected async move(ids: readonly string[], status: string): Promise<void> {
    await this.work.run(() =>
      Promise.all(
        ids.map((id) =>
          this.repository.change(id, { status } as Partial<ShiftDraft>),
        ),
      ),
    );
    this.list.reload();
  }
}
