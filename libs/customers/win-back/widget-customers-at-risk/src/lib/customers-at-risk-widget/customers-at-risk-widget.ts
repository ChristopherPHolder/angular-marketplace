import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { WinBackStore } from '@marketplace/customers/win-back/data-access';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { UserRow } from '@marketplace/entities/user/ui';
import {
  CustomersAtRiskOptions,
  readCustomersAtRiskOptions,
} from '../customers-at-risk-options';

/** Customers who have not been here for the longest time. */
@Component({
  selector: 'customers-customers-at-risk-widget',
  imports: [EmptyState, ErrorMessage, LoadingState, TextPipe, UserRow],
  templateUrl: './customers-at-risk-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((users.hasValue() && !users.value().items.length))`,
  },
})
export class CustomersAtRiskWidget {
  private readonly widget = injectWidget<CustomersAtRiskOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(WinBackStore);
  protected readonly options = readCustomersAtRiskOptions(this.widget.options);
  protected readonly users = this.store.list(() => ({
    sort: 'lastSeenAt',
    filters: { status: 'active' },
    pageSize: this.options.count,
  }));
}
