import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import {
  ChoicePipe,
  MoneyPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { Link } from '@marketplace/design-system/link';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Table, TableContainer } from '@marketplace/design-system/table';
import { APP_CATEGORY_OPTIONS } from '@marketplace/entities/app/model';
import { AppLabel, AppTitlePipe } from '@marketplace/entities/app/ui';
import { ConnectorCatalogStore } from '@marketplace/integrations/connector-catalog/data-access';
import {
  DeprecatedOptions,
  readDeprecatedOptions,
} from '../deprecated-options';

/** Connectors that are paused and will go. */
@Component({
  selector: 'integrations-deprecated-widget',
  imports: [
    AppLabel,
    AppTitlePipe,
    ChoicePipe,
    EmptyState,
    ErrorMessage,
    Link,
    LoadingState,
    MarketLink,
    MoneyPipe,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './deprecated-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((apps.hasValue() && !apps.value().items.length))`,
  },
})
export class DeprecatedWidget {
  private readonly widget = injectWidget<DeprecatedOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(ConnectorCatalogStore);
  protected readonly options = readDeprecatedOptions(this.widget.options);
  protected readonly apps = this.store.list(() => ({
    filters: { status: 'paused' },
    pageSize: this.options.count,
  }));
  protected readonly categoryOptions = APP_CATEGORY_OPTIONS;
}
