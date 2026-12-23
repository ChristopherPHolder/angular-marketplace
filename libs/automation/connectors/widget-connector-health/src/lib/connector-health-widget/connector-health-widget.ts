import { Component, inject } from '@angular/core';
import { ConnectorsStore } from '@marketplace/automation/connectors/data-access';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { SourceConnectionCard } from '@marketplace/entities/source-connection/ui';
import {
  ConnectorHealthOptions,
  readConnectorHealthOptions,
} from '../connector-health-options';

/** Whether the connected systems answer. */
@Component({
  selector: 'automation-connector-health-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    SourceConnectionCard,
    TextPipe,
  ],
  templateUrl: './connector-health-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((sourceConnections.hasValue() && !sourceConnections.value().items.length))`,
  },
})
export class ConnectorHealthWidget {
  private readonly widget = injectWidget<ConnectorHealthOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(ConnectorsStore);
  protected readonly options = readConnectorHealthOptions(this.widget.options);
  protected readonly sourceConnections = this.store.list(() => ({
    pageSize: this.options.count,
  }));
}
