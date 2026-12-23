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
  BankTransactionLoader,
  BankTransactionRepository,
} from '@marketplace/entities/bank-transaction/data-access';
import {
  BANK_TRANSACTION_STATUSES,
  BankTransactionDraft,
} from '@marketplace/entities/bank-transaction/model';
import {
  BankTransactionWays,
  BankTransactionRow,
} from '@marketplace/entities/bank-transaction/ui';

/** Every record of this kind: bank movements. */
@Component({
  selector: 'records-bank-transactions-page',
  imports: [
    Alert,
    BankTransactionRow,
    BankTransactionWays,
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
  templateUrl: './bank-transactions-page.html',
  styleUrl: './bank-transactions-page.scss',
})
export class BankTransactionsPage {
  private readonly repository = inject(BankTransactionRepository);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('records.money.manage'),
  );
  protected readonly work = new Attempt(
    'That didn’t work for all of them. Try again in a moment.',
  );
  protected readonly address = injectListAddress({
    sort: '-bookedAt',
    filters: ['status'],
  });
  protected readonly list = inject(BankTransactionLoader).list(
    this.address.request,
  );
  protected readonly orders = [{ value: '-bookedAt', label: 'Usual order' }];
  protected readonly fields = [
    {
      name: 'status',
      label: 'Status',
      options: BANK_TRANSACTION_STATUSES,
      isMain: true,
    },
  ];

  constructor() {
    describePage(() => ({
      title: 'Bank movements',
      description: 'Every record of this kind: bank movements.',
      isPrivate: true,
    }));
  }

  protected async move(ids: readonly string[], status: string): Promise<void> {
    await this.work.run(() =>
      Promise.all(
        ids.map((id) =>
          this.repository.change(id, {
            status,
          } as Partial<BankTransactionDraft>),
        ),
      ),
    );
    this.list.reload();
  }
}
