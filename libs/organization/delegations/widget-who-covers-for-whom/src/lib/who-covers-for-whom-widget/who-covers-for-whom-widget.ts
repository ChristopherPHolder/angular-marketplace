import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ApprovalRuleRow } from '@marketplace/entities/approval-rule/ui';
import { DelegationsStore } from '@marketplace/organization/delegations/data-access';
import {
  WhoCoversForWhomOptions,
  readWhoCoversForWhomOptions,
} from '../who-covers-for-whom-options';

/** Rules with somebody who steps in. */
@Component({
  selector: 'organization-who-covers-for-whom-widget',
  imports: [
    ApprovalRuleRow,
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    TextPipe,
  ],
  templateUrl: './who-covers-for-whom-widget.html',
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
export class WhoCoversForWhomWidget {
  private readonly widget = injectWidget<WhoCoversForWhomOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(DelegationsStore);
  protected readonly options = readWhoCoversForWhomOptions(this.widget.options);
  protected readonly approvalRules = this.store.approvalRules(() => ({
    sort: 'name',
    filters: { status: 'active' },
    pageSize: this.options.count,
  }));
}
