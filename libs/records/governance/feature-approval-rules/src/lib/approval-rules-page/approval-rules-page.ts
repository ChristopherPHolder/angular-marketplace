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
  ApprovalRuleLoader,
  ApprovalRuleRepository,
} from '@marketplace/entities/approval-rule/data-access';
import {
  APPROVAL_RULE_STATUSES,
  ApprovalRuleDraft,
} from '@marketplace/entities/approval-rule/model';
import {
  ApprovalRuleWays,
  ApprovalRuleRow,
} from '@marketplace/entities/approval-rule/ui';

/** Every record of this kind: approval rules. */
@Component({
  selector: 'records-approval-rules-page',
  imports: [
    Alert,
    ApprovalRuleRow,
    ApprovalRuleWays,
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
  templateUrl: './approval-rules-page.html',
  styleUrl: './approval-rules-page.scss',
})
export class ApprovalRulesPage {
  private readonly repository = inject(ApprovalRuleRepository);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('records.governance.manage'),
  );
  protected readonly work = new Attempt(
    'That didn’t work for all of them. Try again in a moment.',
  );
  protected readonly address = injectListAddress({
    sort: 'name',
    filters: ['status'],
  });
  protected readonly list = inject(ApprovalRuleLoader).list(
    this.address.request,
  );
  protected readonly orders = [{ value: 'name', label: 'Usual order' }];
  protected readonly fields = [
    {
      name: 'status',
      label: 'Status',
      options: APPROVAL_RULE_STATUSES,
      isMain: true,
    },
  ];

  constructor() {
    describePage(() => ({
      title: 'Approval rules',
      description: 'Every record of this kind: approval rules.',
      isPrivate: true,
    }));
  }

  protected async move(ids: readonly string[], status: string): Promise<void> {
    await this.work.run(() =>
      Promise.all(
        ids.map((id) =>
          this.repository.change(id, { status } as Partial<ApprovalRuleDraft>),
        ),
      ),
    );
    this.list.reload();
  }
}
