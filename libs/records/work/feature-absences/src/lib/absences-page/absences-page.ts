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
  AbsenceLoader,
  AbsenceRepository,
} from '@marketplace/entities/absence/data-access';
import {
  ABSENCE_STATUSES,
  AbsenceDraft,
} from '@marketplace/entities/absence/model';
import { AbsenceWays, AbsenceRow } from '@marketplace/entities/absence/ui';

/** Every record of this kind: absences. */
@Component({
  selector: 'records-absences-page',
  imports: [
    AbsenceRow,
    AbsenceWays,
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
    TextPipe,
  ],
  templateUrl: './absences-page.html',
  styleUrl: './absences-page.scss',
})
export class AbsencesPage {
  private readonly repository = inject(AbsenceRepository);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('records.work.manage'),
  );
  protected readonly work = new Attempt(
    'That didn’t work for all of them. Try again in a moment.',
  );
  protected readonly address = injectListAddress({
    sort: '-from',
    filters: ['status'],
  });
  protected readonly list = inject(AbsenceLoader).list(this.address.request);
  protected readonly orders = [{ value: '-from', label: 'Usual order' }];
  protected readonly fields = [
    {
      name: 'status',
      label: 'Status',
      options: ABSENCE_STATUSES,
      isMain: true,
    },
  ];

  constructor() {
    describePage(() => ({
      title: 'Absences',
      description: 'Every record of this kind: absences.',
      isPrivate: true,
    }));
  }

  protected async move(ids: readonly string[], status: string): Promise<void> {
    await this.work.run(() =>
      Promise.all(
        ids.map((id) =>
          this.repository.change(id, { status } as Partial<AbsenceDraft>),
        ),
      ),
    );
    this.list.reload();
  }
}
