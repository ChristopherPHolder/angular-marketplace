import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import {
  ChoicePipe,
  MoneyPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { Link } from '@marketplace/design-system/link';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Table, TableContainer } from '@marketplace/design-system/table';
import { APPROVAL_RULE_SUBJECT_OPTIONS } from '@marketplace/entities/approval-rule/model';
import {
  ApprovalRuleLabel,
  ApprovalRuleTitlePipe,
} from '@marketplace/entities/approval-rule/ui';
import { ApprovalRulesStore } from '@marketplace/organization/approval-rules/data-access';
import {
  RuleConflictsOptions,
  readRuleConflictsOptions,
} from '../rule-conflicts-options';

/** Rules that could clash once they are live. */
@Component({
  selector: 'organization-rule-conflicts-widget',
  imports: [
    ApprovalRuleLabel,
    ApprovalRuleTitlePipe,
    ChoicePipe,
    EmptyState,
    ErrorMessage,
    Link,
    LoadingState,
    MarketLink,
    MoneyPipe,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './rule-conflicts-widget.html',
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.375rem / 1.3 var(--font-heading);
      text-wrap: balance;
    }
    tbody th {
      font-weight: 600;
      text-align: start;
    }
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && ((approvalRules.hasValue() && !approvalRules.value().items.length))`,
  },
})
export class RuleConflictsWidget {
  private readonly widget = injectWidget<RuleConflictsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(ApprovalRulesStore);
  protected readonly options = readRuleConflictsOptions(this.widget.options);
  protected readonly approvalRules = this.store.list(() => ({
    sort: 'name',
    filters: { status: 'draft' },
    pageSize: this.options.count,
  }));
  protected readonly subjectOptions = APPROVAL_RULE_SUBJECT_OPTIONS;
}
