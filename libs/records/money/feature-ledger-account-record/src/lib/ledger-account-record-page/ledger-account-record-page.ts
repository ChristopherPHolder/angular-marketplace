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
  LedgerAccountLoader,
  LedgerAccountRepository,
} from '@marketplace/entities/ledger-account/data-access';
import {
  LedgerAccount,
  LedgerAccountDraft,
} from '@marketplace/entities/ledger-account/model';
import {
  LedgerAccountCard,
  LedgerAccountHighlight,
  LedgerAccountInspector,
  LedgerAccountLabel,
  LedgerAccountTitlePipe,
} from '@marketplace/entities/ledger-account/ui';

/** One record: account in the books, the way it looks across the market. */
@Component({
  selector: 'records-ledger-account-record-page',
  imports: [
    Alert,
    ErrorMessage,
    LedgerAccountCard,
    LedgerAccountHighlight,
    LedgerAccountInspector,
    LedgerAccountLabel,
    LedgerAccountTitlePipe,
    LoadingState,
    MarketLink,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './ledger-account-record-page.html',
  styleUrl: './ledger-account-record-page.scss',
})
export class LedgerAccountRecordPage {
  private readonly params = toSignal(inject(ActivatedRoute).paramMap, {
    requireSync: true,
  });
  protected readonly id = computed(() => this.params().get('id') ?? '');
  private readonly repository = inject(LedgerAccountRepository);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('records.money.manage'),
  );
  protected readonly work = new Attempt(
    'That wasn’t saved. Try again in a moment.',
  );
  protected readonly record = inject(LedgerAccountLoader).one(() => this.id());

  constructor() {
    describePage(() => ({
      title: 'Account in the books',
      description: 'One record: account in the books.',
      isPrivate: true,
    }));
  }

  protected async save(changes: Partial<LedgerAccount>): Promise<void> {
    await this.work.run(() =>
      this.repository.change(this.id(), changes as Partial<LedgerAccountDraft>),
    );
    this.record.reload();
  }
}
