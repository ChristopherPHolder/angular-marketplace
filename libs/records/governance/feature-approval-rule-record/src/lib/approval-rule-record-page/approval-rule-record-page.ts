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
  ApprovalRuleLoader,
  ApprovalRuleRepository,
} from '@marketplace/entities/approval-rule/data-access';
import {
  ApprovalRule,
  ApprovalRuleDraft,
} from '@marketplace/entities/approval-rule/model';
import {
  ApprovalRuleCard,
  ApprovalRuleHighlight,
  ApprovalRuleInspector,
  ApprovalRuleLabel,
  ApprovalRuleTitlePipe,
} from '@marketplace/entities/approval-rule/ui';

/** One record: approval rule, the way it looks across the market. */
@Component({
  selector: 'records-approval-rule-record-page',
  imports: [
    Alert,
    ApprovalRuleCard,
    ApprovalRuleHighlight,
    ApprovalRuleInspector,
    ApprovalRuleLabel,
    ApprovalRuleTitlePipe,
    ErrorMessage,
    LoadingState,
    MarketLink,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './approval-rule-record-page.html',
  styleUrl: './approval-rule-record-page.scss',
})
export class ApprovalRuleRecordPage {
  private readonly params = toSignal(inject(ActivatedRoute).paramMap, {
    requireSync: true,
  });
  protected readonly id = computed(() => this.params().get('id') ?? '');
  private readonly repository = inject(ApprovalRuleRepository);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('records.governance.manage'),
  );
  protected readonly work = new Attempt(
    'That wasn’t saved. Try again in a moment.',
  );
  protected readonly record = inject(ApprovalRuleLoader).one(() => this.id());

  constructor() {
    describePage(() => ({
      title: 'Approval rule',
      description: 'One record: approval rule.',
      isPrivate: true,
    }));
  }

  protected async save(changes: Partial<ApprovalRule>): Promise<void> {
    await this.work.run(() =>
      this.repository.change(this.id(), changes as Partial<ApprovalRuleDraft>),
    );
    this.record.reload();
  }
}
