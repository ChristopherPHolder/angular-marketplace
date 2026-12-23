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
  BusinessRuleLoader,
  BusinessRuleRepository,
} from '@marketplace/entities/business-rule/data-access';
import {
  BusinessRule,
  BusinessRuleDraft,
} from '@marketplace/entities/business-rule/model';
import {
  BusinessRuleCard,
  BusinessRuleHighlight,
  BusinessRuleInspector,
  BusinessRuleLabel,
  BusinessRuleTile,
  BusinessRuleTitlePipe,
} from '@marketplace/entities/business-rule/ui';

/** One record: rule, the way it looks across the market. */
@Component({
  selector: 'records-business-rule-record-page',
  imports: [
    Alert,
    BusinessRuleCard,
    BusinessRuleHighlight,
    BusinessRuleInspector,
    BusinessRuleLabel,
    BusinessRuleTile,
    BusinessRuleTitlePipe,
    ErrorMessage,
    LoadingState,
    MarketLink,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './business-rule-record-page.html',
  styleUrl: './business-rule-record-page.scss',
})
export class BusinessRuleRecordPage {
  private readonly params = toSignal(inject(ActivatedRoute).paramMap, {
    requireSync: true,
  });
  protected readonly id = computed(() => this.params().get('id') ?? '');
  private readonly repository = inject(BusinessRuleRepository);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('records.governance.manage'),
  );
  protected readonly work = new Attempt(
    'That wasn’t saved. Try again in a moment.',
  );
  protected readonly record = inject(BusinessRuleLoader).one(() => this.id());

  constructor() {
    describePage(() => ({
      title: 'Rule',
      description: 'One record: rule.',
      isPrivate: true,
    }));
  }

  protected async save(changes: Partial<BusinessRule>): Promise<void> {
    await this.work.run(() =>
      this.repository.change(this.id(), changes as Partial<BusinessRuleDraft>),
    );
    this.record.reload();
  }
}
