import { Component, inject } from '@angular/core';
import { KindRow } from '@marketplace/core/kinds/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { WinBackStore } from '@marketplace/customers/win-back/data-access';
import { USER_KIND } from '@marketplace/entities/user/model';
import {
  CustomersAtRiskOptions,
  readCustomersAtRiskOptions,
} from '../customers-at-risk-options';

/** Customers who have not been here for the longest time. */
@Component({
  selector: 'customers-customers-at-risk-widget',
  imports: [KindRow, TextPipe, WidgetFrame],
  templateUrl: './customers-at-risk-widget.html',
  styles: `
    :host {
      display: block;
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
})
export class CustomersAtRiskWidget {
  protected readonly userKind = USER_KIND;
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
