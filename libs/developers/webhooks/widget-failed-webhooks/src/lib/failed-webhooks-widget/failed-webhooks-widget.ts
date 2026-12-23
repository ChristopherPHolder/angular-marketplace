import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { WebhooksStore } from '@marketplace/developers/webhooks/data-access';
import { WebhookCard } from '@marketplace/entities/webhook/ui';
import {
  FailedWebhooksOptions,
  readFailedWebhooksOptions,
} from '../failed-webhooks-options';

/** The webhooks that no longer arrive. */
@Component({
  selector: 'developers-failed-webhooks-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    TextPipe,
    WebhookCard,
  ],
  templateUrl: './failed-webhooks-widget.html',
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
export class FailedWebhooksWidget {
  private readonly widget = injectWidget<FailedWebhooksOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(WebhooksStore);
  protected readonly options = readFailedWebhooksOptions(this.widget.options);
  protected readonly webhooks = this.store.list(() => ({
    sort: '-createdAt',
    filters: { status: 'failing' },
    pageSize: this.options.count,
  }));
}
