import { Component, inject } from '@angular/core';
import { NegotiatedTermsStore } from '@marketplace/commissions/negotiated-terms/data-access';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ContractRow } from '@marketplace/entities/contract/ui';
import {
  ApprovalQueueOptions,
  readApprovalQueueOptions,
} from '../approval-queue-options';

/** Terms somebody has to approve before they apply. */
@Component({
  selector: 'commissions-approval-queue-widget',
  imports: [
    Arrangement,
    ContractRow,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    TextPipe,
  ],
  templateUrl: './approval-queue-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((contracts.hasValue() && !contracts.value().items.length))`,
  },
})
export class ApprovalQueueWidget {
  private readonly widget = injectWidget<ApprovalQueueOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(NegotiatedTermsStore);
  protected readonly options = readApprovalQueueOptions(this.widget.options);
  protected readonly contracts = this.store.list(() => ({
    sort: 'startsAt',
    filters: { status: 'review' },
    pageSize: this.options.count,
  }));
}
