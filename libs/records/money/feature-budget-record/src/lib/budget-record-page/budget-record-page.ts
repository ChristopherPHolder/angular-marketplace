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
  BudgetLoader,
  BudgetRepository,
} from '@marketplace/entities/budget/data-access';
import { Budget, BudgetDraft } from '@marketplace/entities/budget/model';
import {
  BudgetCard,
  BudgetHighlight,
  BudgetInspector,
  BudgetLabel,
  BudgetTile,
  BudgetTitlePipe,
} from '@marketplace/entities/budget/ui';

/** One record: budget, the way it looks across the market. */
@Component({
  selector: 'records-budget-record-page',
  imports: [
    Alert,
    BudgetCard,
    BudgetHighlight,
    BudgetInspector,
    BudgetLabel,
    BudgetTile,
    BudgetTitlePipe,
    ErrorMessage,
    LoadingState,
    MarketLink,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './budget-record-page.html',
  styleUrl: './budget-record-page.scss',
})
export class BudgetRecordPage {
  private readonly params = toSignal(inject(ActivatedRoute).paramMap, {
    requireSync: true,
  });
  protected readonly id = computed(() => this.params().get('id') ?? '');
  private readonly repository = inject(BudgetRepository);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('records.money.manage'),
  );
  protected readonly work = new Attempt(
    'That wasn’t saved. Try again in a moment.',
  );
  protected readonly record = inject(BudgetLoader).one(() => this.id());

  constructor() {
    describePage(() => ({
      title: 'Budget',
      description: 'One record: budget.',
      isPrivate: true,
    }));
  }

  protected async save(changes: Partial<Budget>): Promise<void> {
    await this.work.run(() =>
      this.repository.change(this.id(), changes as Partial<BudgetDraft>),
    );
    this.record.reload();
  }
}
