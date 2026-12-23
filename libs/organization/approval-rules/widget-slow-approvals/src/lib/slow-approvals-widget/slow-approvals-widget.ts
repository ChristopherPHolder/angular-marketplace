import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ApprovalRuleRow } from '@marketplace/entities/approval-rule/ui';
import { ApprovalRulesStore } from '@marketplace/organization/approval-rules/data-access';
import {
  SlowApprovalsOptions,
  readSlowApprovalsOptions,
} from '../slow-approvals-options';

/** Rules that take the longest because many have to agree. */
@Component({
  selector: 'organization-slow-approvals-widget',
  imports: [ApprovalRuleRow, EmptyState, ErrorMessage, LoadingState, TextPipe],
  templateUrl: './slow-approvals-widget.html',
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
    .items {
      display: grid;
      gap: calc(var(--space) * 4);
      margin: 0;
      padding: 0;
      list-style: none;
    }
    .items {
      gap: 0;
      font-size: 0.875rem;
    }
    li {
      padding-block: calc(var(--space) * 2);
      border-block-end: 1px solid var(--color-border);
    }
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && ((approvalRules.hasValue() && !approvalRules.value().items.length))`,
  },
})
export class SlowApprovalsWidget {
  private readonly widget = injectWidget<SlowApprovalsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(ApprovalRulesStore);
  protected readonly options = readSlowApprovalsOptions(this.widget.options);
  protected readonly approvalRules = this.store.list(() => ({
    sort: '-steps',
    filters: { status: 'active' },
    pageSize: this.options.count,
  }));
}
