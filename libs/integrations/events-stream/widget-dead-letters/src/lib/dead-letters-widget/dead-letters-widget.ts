import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { WebhookRow } from '@marketplace/entities/webhook/ui';
import { EventsStreamStore } from '@marketplace/integrations/events-stream/data-access';
import {
  DeadLettersOptions,
  readDeadLettersOptions,
} from '../dead-letters-options';

/** Receivers whose events could not be delivered. */
@Component({
  selector: 'integrations-dead-letters-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    TextPipe,
    WebhookRow,
  ],
  templateUrl: './dead-letters-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((webhooks.hasValue() && !webhooks.value().items.length))`,
  },
})
export class DeadLettersWidget {
  private readonly widget = injectWidget<DeadLettersOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(EventsStreamStore);
  protected readonly options = readDeadLettersOptions(this.widget.options);
  protected readonly webhooks = this.store.list(() => ({
    sort: '-failuresInARow',
    filters: { status: 'failing' },
    pageSize: this.options.count,
  }));
}
