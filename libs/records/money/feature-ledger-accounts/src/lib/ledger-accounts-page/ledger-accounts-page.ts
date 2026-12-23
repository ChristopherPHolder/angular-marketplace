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
  LedgerAccountLoader,
  LedgerAccountRepository,
} from '@marketplace/entities/ledger-account/data-access';
import {
  LEDGER_ACCOUNT_STATUSES,
  LedgerAccountDraft,
} from '@marketplace/entities/ledger-account/model';
import {
  LedgerAccountWays,
  LedgerAccountRow,
} from '@marketplace/entities/ledger-account/ui';

/** Every record of this kind: accounts in the books. */
@Component({
  selector: 'records-ledger-accounts-page',
  imports: [
    Alert,
    ErrorMessage,
    LedgerAccountRow,
    LedgerAccountWays,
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
  templateUrl: './ledger-accounts-page.html',
  styleUrl: './ledger-accounts-page.scss',
})
export class LedgerAccountsPage {
  private readonly repository = inject(LedgerAccountRepository);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('records.money.manage'),
  );
  protected readonly work = new Attempt(
    'That didn’t work for all of them. Try again in a moment.',
  );
  protected readonly address = injectListAddress({
    sort: 'code',
    filters: ['status'],
  });
  protected readonly list = inject(LedgerAccountLoader).list(
    this.address.request,
  );
  protected readonly orders = [{ value: 'code', label: 'Usual order' }];
  protected readonly fields = [
    {
      name: 'status',
      label: 'Status',
      options: LEDGER_ACCOUNT_STATUSES,
      isMain: true,
    },
  ];

  constructor() {
    describePage(() => ({
      title: 'Accounts in the books',
      description: 'Every record of this kind: accounts in the books.',
      isPrivate: true,
    }));
  }

  protected async move(ids: readonly string[], status: string): Promise<void> {
    await this.work.run(() =>
      Promise.all(
        ids.map((id) =>
          this.repository.change(id, { status } as Partial<LedgerAccountDraft>),
        ),
      ),
    );
    this.list.reload();
  }
}
