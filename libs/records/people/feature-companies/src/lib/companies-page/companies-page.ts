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
  CompanyLoader,
  CompanyRepository,
} from '@marketplace/entities/company/data-access';
import {
  COMPANY_STATUSES,
  CompanyDraft,
} from '@marketplace/entities/company/model';
import { CompanyWays, CompanyRow } from '@marketplace/entities/company/ui';

/** Every record of this kind: companies. */
@Component({
  selector: 'records-companies-page',
  imports: [
    Alert,
    CompanyRow,
    CompanyWays,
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
  templateUrl: './companies-page.html',
  styleUrl: './companies-page.scss',
})
export class CompaniesPage {
  private readonly repository = inject(CompanyRepository);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('records.people.manage'),
  );
  protected readonly work = new Attempt(
    'That didn’t work for all of them. Try again in a moment.',
  );
  protected readonly address = injectListAddress({
    sort: 'name',
    filters: ['status'],
  });
  protected readonly list = inject(CompanyLoader).list(this.address.request);
  protected readonly orders = [{ value: 'name', label: 'Usual order' }];
  protected readonly fields = [
    {
      name: 'status',
      label: 'Status',
      options: COMPANY_STATUSES,
      isMain: true,
    },
  ];

  constructor() {
    describePage(() => ({
      title: 'Companies',
      description: 'Every record of this kind: companies.',
      isPrivate: true,
    }));
  }

  protected async move(ids: readonly string[], status: string): Promise<void> {
    await this.work.run(() =>
      Promise.all(
        ids.map((id) =>
          this.repository.change(id, { status } as Partial<CompanyDraft>),
        ),
      ),
    );
    this.list.reload();
  }
}
