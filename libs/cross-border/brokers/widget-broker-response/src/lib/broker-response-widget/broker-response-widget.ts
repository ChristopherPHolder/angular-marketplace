import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { BrokersStore } from '@marketplace/cross-border/brokers/data-access';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { PartnerRow } from '@marketplace/entities/partner/ui';
import {
  BrokerResponseOptions,
  readBrokerResponseOptions,
} from '../broker-response-options';

/** Brokers who have not answered. */
@Component({
  selector: 'cross-border-broker-response-widget',
  imports: [EmptyState, ErrorMessage, LoadingState, PartnerRow, TextPipe],
  templateUrl: './broker-response-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((partners.hasValue() && !partners.value().items.length))`,
  },
})
export class BrokerResponseWidget {
  private readonly widget = injectWidget<BrokerResponseOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(BrokersStore);
  protected readonly options = readBrokerResponseOptions(this.widget.options);
  protected readonly partners = this.store.list(() => ({
    sort: 'joinedAt',
    filters: { status: 'applied' },
    pageSize: this.options.count,
  }));
}
