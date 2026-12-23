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
  CaseLoader,
  CaseRepository,
} from '@marketplace/entities/case/data-access';
import { CASE_STATUSES, CaseDraft } from '@marketplace/entities/case/model';
import { CaseWays, CaseRow } from '@marketplace/entities/case/ui';

/** Every record of this kind: cases. */
@Component({
  selector: 'records-cases-page',
  imports: [
    Alert,
    CaseRow,
    CaseWays,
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
  templateUrl: './cases-page.html',
  styleUrl: './cases-page.scss',
})
export class CasesPage {
  private readonly repository = inject(CaseRepository);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('records.governance.manage'),
  );
  protected readonly work = new Attempt(
    'That didn’t work for all of them. Try again in a moment.',
  );
  protected readonly address = injectListAddress({
    sort: '-updatedAt',
    filters: ['status'],
  });
  protected readonly list = inject(CaseLoader).list(this.address.request);
  protected readonly orders = [{ value: '-updatedAt', label: 'Usual order' }];
  protected readonly fields = [
    { name: 'status', label: 'Status', options: CASE_STATUSES, isMain: true },
  ];

  constructor() {
    describePage(() => ({
      title: 'Cases',
      description: 'Every record of this kind: cases.',
      isPrivate: true,
    }));
  }

  protected async move(ids: readonly string[], status: string): Promise<void> {
    await this.work.run(() =>
      Promise.all(
        ids.map((id) =>
          this.repository.change(id, { status } as Partial<CaseDraft>),
        ),
      ),
    );
    this.list.reload();
  }
}
