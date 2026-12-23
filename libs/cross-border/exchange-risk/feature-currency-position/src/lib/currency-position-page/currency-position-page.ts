import { Component, computed, inject } from '@angular/core';
import { ActionsMenu } from '@marketplace/core/actions/ui';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import {
  Arrangement,
  Each,
  PageLayout,
  RecordHeading,
  Slot,
} from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectRouteId } from '@marketplace/core/navigation/data-access';
import { Permissions } from '@marketplace/core/permissions/util';
import { NextSteps } from '@marketplace/core/processes/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { ExchangeRiskStore } from '@marketplace/cross-border/exchange-risk/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  BankTransaction,
  BankTransactionStatus,
  bankTransactionTitle,
} from '@marketplace/entities/bank-transaction/model';
import {
  BankTransactionHighlight,
  BankTransactionInspector,
  BankTransactionLabel,
  BankTransactionTile,
  BankTransactionTitlePipe,
} from '@marketplace/entities/bank-transaction/ui';
import { CurrencyPositionPageFacts } from '../currency-position-page-facts/currency-position-page-facts';

/** Amount, rate then, rate now and the difference. */
@Component({
  selector: 'cross-border-currency-position-page',
  imports: [
    ActionsMenu,
    Alert,
    Arrangement,
    BankTransactionHighlight,
    BankTransactionInspector,
    BankTransactionLabel,
    BankTransactionTile,
    BankTransactionTitlePipe,
    CurrencyPositionPageFacts,
    Each,
    LoadFailure,
    LoadingState,
    NextSteps,
    PageLayout,
    RecordHeading,
    Slot,
    TextPipe,
  ],
  templateUrl: './currency-position-page.html',
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
  `,
})
export class CurrencyPositionPage {
  private readonly store = inject(ExchangeRiskStore);
  private readonly permissions = inject(Permissions);
  protected readonly canEdit = computed(() =>
    this.permissions.can('cross-border.exchange-risk.manage'),
  );
  protected readonly saving = new Attempt();

  protected readonly id = injectRouteId();
  protected readonly bankTransaction = this.store.one(this.id);
  private readonly around = this.store.list(() => ({ pageSize: 5 }));
  protected readonly others = computed(() =>
    this.around.hasValue()
      ? this.around.value().items.filter(({ id }) => id !== this.id())
      : [],
  );

  protected readonly steps = computed(() =>
    this.bankTransaction.hasValue() &&
    this.permissions.can('cross-border.exchange-risk.manage')
      ? this.store.steps(this.bankTransaction.value())
      : [],
  );
  protected readonly moving = new Attempt();

  constructor() {
    describePage(() => {
      const bankTransaction = this.bankTransaction.hasValue()
        ? this.bankTransaction.value()
        : undefined;
      return {
        title: bankTransaction
          ? bankTransactionTitle(bankTransaction)
          : 'Currency position',
        description: 'Amount, rate then, rate now and the difference.',
        isPrivate: true,
      };
    });
  }

  protected async move(status: BankTransactionStatus): Promise<void> {
    const bankTransaction = this.bankTransaction.value();
    if (!bankTransaction) return;
    await this.moving.run(async () =>
      this.bankTransaction.set(await this.store.move(bankTransaction, status)),
    );
  }
  protected async save(changes: Partial<BankTransaction>): Promise<void> {
    const bankTransaction = this.bankTransaction.value();
    if (!bankTransaction) return;
    await this.saving.run(async () =>
      this.bankTransaction.set(
        await this.store.change(bankTransaction.id, changes),
      ),
    );
  }
}
