import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { OrderRow } from '@marketplace/entities/order/ui';
import { PunchoutStore } from '@marketplace/procurement/punchout/data-access';
import {
  LastSessionOptions,
  readLastSessionOptions,
} from '../last-session-options';

/** The newest baskets that came back from outside. */
@Component({
  selector: 'procurement-last-session-widget',
  imports: [EmptyState, ErrorMessage, LoadingState, OrderRow, TextPipe],
  templateUrl: './last-session-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((orders.hasValue() && !orders.value().items.length))`,
  },
})
export class LastSessionWidget {
  private readonly widget = injectWidget<LastSessionOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(PunchoutStore);
  protected readonly options = readLastSessionOptions(this.widget.options);
  protected readonly orders = this.store.orders(() => ({
    sort: '-placedAt',
    pageSize: this.options.count,
  }));
}
