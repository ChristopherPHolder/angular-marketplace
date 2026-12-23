import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { AppCard } from '@marketplace/entities/app/ui';
import { ConnectorCatalogStore } from '@marketplace/integrations/connector-catalog/data-access';
import {
  NewConnectorsOptions,
  readNewConnectorsOptions,
} from '../new-connectors-options';

/** Connectors added lately. */
@Component({
  selector: 'integrations-new-connectors-widget',
  imports: [
    AppCard,
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    TextPipe,
  ],
  templateUrl: './new-connectors-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((apps.hasValue() && !apps.value().items.length))`,
  },
})
export class NewConnectorsWidget {
  private readonly widget = injectWidget<NewConnectorsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(ConnectorCatalogStore);
  protected readonly options = readNewConnectorsOptions(this.widget.options);
  protected readonly apps = this.store.list(() => ({
    sort: '-updatedAt',
    filters: { status: 'live' },
    pageSize: this.options.count,
  }));
}
