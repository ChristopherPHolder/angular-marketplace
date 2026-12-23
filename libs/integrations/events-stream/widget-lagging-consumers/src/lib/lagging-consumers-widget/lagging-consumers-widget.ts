import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { Link } from '@marketplace/design-system/link';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Table, TableContainer } from '@marketplace/design-system/table';
import {
  WebhookLabel,
  WebhookTitlePipe,
} from '@marketplace/entities/webhook/ui';
import { EventsStreamStore } from '@marketplace/integrations/events-stream/data-access';
import {
  LaggingConsumersOptions,
  readLaggingConsumersOptions,
} from '../lagging-consumers-options';

/** Receivers that fall behind. */
@Component({
  selector: 'integrations-lagging-consumers-widget',
  imports: [
    DatePipe,
    EmptyState,
    ErrorMessage,
    Link,
    LoadingState,
    MarketLink,
    NumberPipe,
    Table,
    TableContainer,
    TextPipe,
    WebhookLabel,
    WebhookTitlePipe,
  ],
  templateUrl: './lagging-consumers-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((webhooks.hasValue() && !webhooks.value().items.length))`,
  },
})
export class LaggingConsumersWidget {
  private readonly widget = injectWidget<LaggingConsumersOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(EventsStreamStore);
  protected readonly options = readLaggingConsumersOptions(this.widget.options);
  protected readonly webhooks = this.store.list(() => ({
    filters: { status: 'paused' },
    pageSize: this.options.count,
  }));
}
