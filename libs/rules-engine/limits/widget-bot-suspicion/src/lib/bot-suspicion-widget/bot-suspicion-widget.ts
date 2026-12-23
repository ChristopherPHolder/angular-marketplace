import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { OrderRow } from '@marketplace/entities/order/ui';
import { LimitsStore } from '@marketplace/rules-engine/limits/data-access';
import {
  BotSuspicionOptions,
  readBotSuspicionOptions,
} from '../bot-suspicion-options';

/** Orders that wait while they are checked. */
@Component({
  selector: 'rules-engine-bot-suspicion-widget',
  imports: [EmptyState, ErrorMessage, LoadingState, OrderRow, TextPipe],
  templateUrl: './bot-suspicion-widget.html',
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
export class BotSuspicionWidget {
  private readonly widget = injectWidget<BotSuspicionOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(LimitsStore);
  protected readonly options = readBotSuspicionOptions(this.widget.options);
  protected readonly orders = this.store.orders(() => ({
    sort: '-placedAt',
    filters: { status: 'placed' },
    pageSize: this.options.count,
  }));
}
