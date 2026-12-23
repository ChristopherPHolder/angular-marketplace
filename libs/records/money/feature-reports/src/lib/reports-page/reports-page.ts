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
  ReportLoader,
  ReportRepository,
} from '@marketplace/entities/report/data-access';
import {
  REPORT_STATUSES,
  ReportDraft,
} from '@marketplace/entities/report/model';
import { ReportWays, ReportRow } from '@marketplace/entities/report/ui';

/** Every record of this kind: reports. */
@Component({
  selector: 'records-reports-page',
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
    ReportRow,
    ReportWays,
    Slot,
    TextPipe,
  ],
  templateUrl: './reports-page.html',
  styleUrl: './reports-page.scss',
})
export class ReportsPage {
  private readonly repository = inject(ReportRepository);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('records.money.manage'),
  );
  protected readonly work = new Attempt(
    'That didn’t work for all of them. Try again in a moment.',
  );
  protected readonly address = injectListAddress({
    sort: 'title',
    filters: ['status'],
  });
  protected readonly list = inject(ReportLoader).list(this.address.request);
  protected readonly orders = [{ value: 'title', label: 'Usual order' }];
  protected readonly fields = [
    { name: 'status', label: 'Status', options: REPORT_STATUSES, isMain: true },
  ];

  constructor() {
    describePage(() => ({
      title: 'Reports',
      description: 'Every record of this kind: reports.',
      isPrivate: true,
    }));
  }

  protected async move(ids: readonly string[], status: string): Promise<void> {
    await this.work.run(() =>
      Promise.all(
        ids.map((id) =>
          this.repository.change(id, { status } as Partial<ReportDraft>),
        ),
      ),
    );
    this.list.reload();
  }
}
