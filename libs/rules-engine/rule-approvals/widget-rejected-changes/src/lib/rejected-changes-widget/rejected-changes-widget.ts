import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ApprovalRuleRow } from '@marketplace/entities/approval-rule/ui';
import { RuleApprovalsStore } from '@marketplace/rules-engine/rule-approvals/data-access';
import {
  RejectedChangesOptions,
  readRejectedChangesOptions,
} from '../rejected-changes-options';

/** Approvals that were stopped. */
@Component({
  selector: 'rules-engine-rejected-changes-widget',
  imports: [ApprovalRuleRow, EmptyState, ErrorMessage, LoadingState, TextPipe],
  templateUrl: './rejected-changes-widget.html',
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
export class RejectedChangesWidget {
  private readonly widget = injectWidget<RejectedChangesOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(RuleApprovalsStore);
  protected readonly options = readRejectedChangesOptions(this.widget.options);
  protected readonly approvalRules = this.store.list(() => ({
    sort: 'threshold',
    filters: { status: 'paused' },
    pageSize: this.options.count,
  }));
}
