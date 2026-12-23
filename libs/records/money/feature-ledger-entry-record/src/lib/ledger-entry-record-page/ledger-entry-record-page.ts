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
  LedgerEntryLoader,
  LedgerEntryRepository,
} from '@marketplace/entities/ledger-entry/data-access';
import {
  LedgerEntry,
  LedgerEntryDraft,
} from '@marketplace/entities/ledger-entry/model';
import {
  LedgerEntryCard,
  LedgerEntryHighlight,
  LedgerEntryInspector,
  LedgerEntryLabel,
  LedgerEntryTitlePipe,
} from '@marketplace/entities/ledger-entry/ui';

/** One record: entry, the way it looks across the market. */
@Component({
  selector: 'records-ledger-entry-record-page',
  imports: [
    Alert,
    ErrorMessage,
    LedgerEntryCard,
    LedgerEntryHighlight,
    LedgerEntryInspector,
    LedgerEntryLabel,
    LedgerEntryTitlePipe,
    LoadingState,
    MarketLink,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './ledger-entry-record-page.html',
  styleUrl: './ledger-entry-record-page.scss',
})
export class LedgerEntryRecordPage {
  private readonly params = toSignal(inject(ActivatedRoute).paramMap, {
    requireSync: true,
  });
  protected readonly id = computed(() => this.params().get('id') ?? '');
  private readonly repository = inject(LedgerEntryRepository);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('records.money.manage'),
  );
  protected readonly work = new Attempt(
    'That wasn’t saved. Try again in a moment.',
  );
  protected readonly record = inject(LedgerEntryLoader).one(() => this.id());

  constructor() {
    describePage(() => ({
      title: 'Entry',
      description: 'One record: entry.',
      isPrivate: true,
    }));
  }

  protected async save(changes: Partial<LedgerEntry>): Promise<void> {
    await this.work.run(() =>
      this.repository.change(this.id(), changes as Partial<LedgerEntryDraft>),
    );
    this.record.reload();
  }
}
