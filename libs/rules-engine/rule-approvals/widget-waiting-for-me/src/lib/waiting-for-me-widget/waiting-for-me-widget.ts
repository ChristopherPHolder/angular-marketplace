import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Session } from '@marketplace/core/session/util';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ApprovalRuleRow } from '@marketplace/entities/approval-rule/ui';
import { RuleApprovalsStore } from '@marketplace/rules-engine/rule-approvals/data-access';
import {
  WaitingForMeOptions,
  readWaitingForMeOptions,
} from '../waiting-for-me-options';

/** Changes that need a second look. */
@Component({
  selector: 'rules-engine-waiting-for-me-widget',
  imports: [
    ApprovalRuleRow,
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    TextPipe,
  ],
  templateUrl: './waiting-for-me-widget.html',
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
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && ((approvalRules.hasValue() && !approvalRules.value().items.length))`,
  },
})
export class WaitingForMeWidget {
  private readonly widget = injectWidget<WaitingForMeOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(RuleApprovalsStore);
  private readonly session = inject(Session);
  protected readonly options = readWaitingForMeOptions(this.widget.options);
  protected readonly approvalRules = this.store.list(() => ({
    sort: 'steps',
    filters: { status: 'active', approverId: this.session.user()?.id ?? '' },
    pageSize: this.options.count,
  }));
}
