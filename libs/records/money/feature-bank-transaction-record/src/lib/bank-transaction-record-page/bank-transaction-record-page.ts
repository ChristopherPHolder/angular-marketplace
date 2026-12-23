import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { Permissions } from '@marketplace/core/permissions/util';
import { Alert } from '@marketplace/design-system/alert';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  BankTransactionLoader,
  BankTransactionRepository,
} from '@marketplace/entities/bank-transaction/data-access';
import {
  BankTransaction,
  BankTransactionDraft,
} from '@marketplace/entities/bank-transaction/model';
import {
  BankTransactionCard,
  BankTransactionHighlight,
  BankTransactionInspector,
  BankTransactionLabel,
  BankTransactionTile,
  BankTransactionTitlePipe,
} from '@marketplace/entities/bank-transaction/ui';

/** One record: bank movement, the way it looks across the market. */
@Component({
  selector: 'records-bank-transaction-record-page',
  imports: [
    Alert,
    BankTransactionCard,
    BankTransactionHighlight,
    BankTransactionInspector,
    BankTransactionLabel,
    BankTransactionTile,
    BankTransactionTitlePipe,
    ErrorMessage,
    LoadingState,
    MarketLink,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './bank-transaction-record-page.html',
  styleUrl: './bank-transaction-record-page.scss',
})
export class BankTransactionRecordPage {
  private readonly params = toSignal(inject(ActivatedRoute).paramMap, {
    requireSync: true,
  });
  protected readonly id = computed(() => this.params().get('id') ?? '');
  private readonly repository = inject(BankTransactionRepository);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('records.money.manage'),
  );
  protected readonly work = new Attempt(
    'That wasn’t saved. Try again in a moment.',
  );
  protected readonly record = inject(BankTransactionLoader).one(() =>
    this.id(),
  );

  constructor() {
    describePage(() => ({
      title: 'Bank movement',
      description: 'One record: bank movement.',
      isPrivate: true,
    }));
  }

  protected async save(changes: Partial<BankTransaction>): Promise<void> {
    await this.work.run(() =>
      this.repository.change(
        this.id(),
        changes as Partial<BankTransactionDraft>,
      ),
    );
    this.record.reload();
  }
}
