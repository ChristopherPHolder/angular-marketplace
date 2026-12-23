import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ClientCard } from '@marketplace/entities/client/ui';
import { ClientsStore } from '@marketplace/platform/clients/data-access';
import {
  ClientStatusOptions,
  readClientStatusOptions,
} from '../client-status-options';

/** The clients and how they stand. */
@Component({
  selector: 'platform-client-status-widget',
  imports: [
    Arrangement,
    ClientCard,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    TextPipe,
  ],
  templateUrl: './client-status-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((clients.hasValue() && !clients.value().items.length))`,
  },
})
export class ClientStatusWidget {
  private readonly widget = injectWidget<ClientStatusOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(ClientsStore);
  protected readonly options = readClientStatusOptions(this.widget.options);
  protected readonly clients = this.store.list(() => ({
    pageSize: this.options.count,
  }));
}
