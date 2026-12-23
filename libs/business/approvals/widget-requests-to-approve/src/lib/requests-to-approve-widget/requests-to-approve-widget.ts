import { Component, inject } from '@angular/core';
import { ApprovalsStore } from '@marketplace/business/approvals/data-access';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import {
  DatePipe,
  MoneyPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Table, TableContainer } from '@marketplace/design-system/table';
import {
  RequisitionLabel,
  RequisitionTitlePipe,
} from '@marketplace/entities/requisition/ui';
import {
  RequestsToApproveOptions,
  readRequestsToApproveOptions,
} from '../requests-to-approve-options';

/** Purchase requests that wait for a yes or a no. */
@Component({
  selector: 'business-requests-to-approve-widget',
  imports: [
    DatePipe,
    EmptyState,
    ErrorMessage,
    LoadingState,
    MoneyPipe,
    RequisitionLabel,
    RequisitionTitlePipe,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './requests-to-approve-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((requisitions.hasValue() && !requisitions.value().items.length))`,
  },
})
export class RequestsToApproveWidget {
  private readonly widget = injectWidget<RequestsToApproveOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(ApprovalsStore);
  protected readonly options = readRequestsToApproveOptions(
    this.widget.options,
  );
  protected readonly requisitions = this.store.list(() => ({
    sort: 'neededBy',
    filters: { status: 'waiting' },
    pageSize: this.options.count,
  }));
}
