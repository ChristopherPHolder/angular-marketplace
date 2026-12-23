import { Component, inject } from '@angular/core';
import { RequisitionsStore } from '@marketplace/business/requisitions/data-access';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Session } from '@marketplace/core/session/util';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { RequisitionRow } from '@marketplace/entities/requisition/ui';
import {
  MyPurchaseRequestsOptions,
  readMyPurchaseRequestsOptions,
} from '../my-purchase-requests-options';

/** What somebody asked the company to buy, and where it stands. */
@Component({
  selector: 'business-my-purchase-requests-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    RequisitionRow,
    TextPipe,
  ],
  templateUrl: './my-purchase-requests-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((requisitions.hasValue() && !requisitions.value().items.length))`,
  },
})
export class MyPurchaseRequestsWidget {
  private readonly widget = injectWidget<MyPurchaseRequestsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(RequisitionsStore);
  private readonly session = inject(Session);
  protected readonly options = readMyPurchaseRequestsOptions(
    this.widget.options,
  );
  protected readonly requisitions = this.store.list(() => ({
    sort: '-createdAt',
    filters: { requesterId: this.session.user()?.id ?? '' },
    pageSize: this.options.count,
  }));
}
