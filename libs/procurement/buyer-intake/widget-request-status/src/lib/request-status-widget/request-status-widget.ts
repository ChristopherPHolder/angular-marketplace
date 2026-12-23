import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Session } from '@marketplace/core/session/util';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { RequisitionRow } from '@marketplace/entities/requisition/ui';
import { BuyerIntakeStore } from '@marketplace/procurement/buyer-intake/data-access';
import {
  RequestStatusOptions,
  readRequestStatusOptions,
} from '../request-status-options';

/** What somebody asked a buyer for, and how far it is. */
@Component({
  selector: 'procurement-request-status-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    RequisitionRow,
    TextPipe,
  ],
  templateUrl: './request-status-widget.html',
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
export class RequestStatusWidget {
  private readonly widget = injectWidget<RequestStatusOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(BuyerIntakeStore);
  private readonly session = inject(Session);
  protected readonly options = readRequestStatusOptions(this.widget.options);
  protected readonly requisitions = this.store.list(() => ({
    sort: '-createdAt',
    filters: { requesterId: this.session.user()?.id ?? '' },
    pageSize: this.options.count,
  }));
}
