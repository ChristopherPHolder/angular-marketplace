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
  ContractLoader,
  ContractRepository,
} from '@marketplace/entities/contract/data-access';
import { Contract, ContractDraft } from '@marketplace/entities/contract/model';
import {
  ContractCard,
  ContractHighlight,
  ContractInspector,
  ContractLabel,
  ContractTile,
  ContractTitlePipe,
} from '@marketplace/entities/contract/ui';

/** One record: contract, the way it looks across the market. */
@Component({
  selector: 'records-contract-record-page',
  imports: [
    Alert,
    ContractCard,
    ContractHighlight,
    ContractInspector,
    ContractLabel,
    ContractTile,
    ContractTitlePipe,
    ErrorMessage,
    LoadingState,
    MarketLink,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './contract-record-page.html',
  styleUrl: './contract-record-page.scss',
})
export class ContractRecordPage {
  private readonly params = toSignal(inject(ActivatedRoute).paramMap, {
    requireSync: true,
  });
  protected readonly id = computed(() => this.params().get('id') ?? '');
  private readonly repository = inject(ContractRepository);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('records.sales.manage'),
  );
  protected readonly work = new Attempt(
    'That wasn’t saved. Try again in a moment.',
  );
  protected readonly record = inject(ContractLoader).one(() => this.id());

  constructor() {
    describePage(() => ({
      title: 'Contract',
      description: 'One record: contract.',
      isPrivate: true,
    }));
  }

  protected async save(changes: Partial<Contract>): Promise<void> {
    await this.work.run(() =>
      this.repository.change(this.id(), changes as Partial<ContractDraft>),
    );
    this.record.reload();
  }
}
