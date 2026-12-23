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
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  LedgerAccount,
  LedgerAccountStatus,
  ledgerAccountTitle,
} from '@marketplace/entities/ledger-account/model';
import {
  LedgerAccountCard,
  LedgerAccountHighlight,
  LedgerAccountInspector,
  LedgerAccountLabel,
  LedgerAccountTitlePipe,
} from '@marketplace/entities/ledger-account/ui';
import { AccountsStore } from '@marketplace/finance/accounts/data-access';
import { LedgerAccountPageFacts } from '../ledger-account-page-facts/ledger-account-page-facts';

/** What it is for, and what is on it. */
@Component({
  selector: 'finance-ledger-account-page',
  imports: [
    ActionsMenu,
    Alert,
    Arrangement,
    Each,
    LedgerAccountCard,
    LedgerAccountHighlight,
    LedgerAccountInspector,
    LedgerAccountLabel,
    LedgerAccountPageFacts,
    LedgerAccountTitlePipe,
    LoadFailure,
    LoadingState,
    NextSteps,
    PageLayout,
    RecordHeading,
    Slot,
    TextPipe,
  ],
  templateUrl: './ledger-account-page.html',
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
  `,
})
export class LedgerAccountPage {
  private readonly store = inject(AccountsStore);
  private readonly permissions = inject(Permissions);
  protected readonly canEdit = computed(() =>
    this.permissions.can('finance.accounts.manage'),
  );
  protected readonly saving = new Attempt();

  protected readonly id = injectRouteId();
  protected readonly ledgerAccount = this.store.one(this.id);
  private readonly around = this.store.list(() => ({ pageSize: 5 }));
  protected readonly others = computed(() =>
    this.around.hasValue()
      ? this.around.value().items.filter(({ id }) => id !== this.id())
      : [],
  );

  protected readonly steps = computed(() =>
    this.ledgerAccount.hasValue() &&
    this.permissions.can('finance.accounts.manage')
      ? this.store.steps(this.ledgerAccount.value())
      : [],
  );
  protected readonly moving = new Attempt();

  constructor() {
    describePage(() => {
      const ledgerAccount = this.ledgerAccount.hasValue()
        ? this.ledgerAccount.value()
        : undefined;
      return {
        title: ledgerAccount
          ? ledgerAccountTitle(ledgerAccount)
          : 'Ledger account',
        description: 'What it is for, and what is on it.',
        isPrivate: true,
      };
    });
  }

  protected async move(status: LedgerAccountStatus): Promise<void> {
    const ledgerAccount = this.ledgerAccount.value();
    if (!ledgerAccount) return;
    await this.moving.run(async () =>
      this.ledgerAccount.set(await this.store.move(ledgerAccount, status)),
    );
  }
  protected async save(changes: Partial<LedgerAccount>): Promise<void> {
    const ledgerAccount = this.ledgerAccount.value();
    if (!ledgerAccount) return;
    await this.saving.run(async () =>
      this.ledgerAccount.set(
        await this.store.change(ledgerAccount.id, changes),
      ),
    );
  }
}
