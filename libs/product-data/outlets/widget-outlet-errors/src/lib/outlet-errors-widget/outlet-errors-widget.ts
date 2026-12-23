import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { SourceConnectionRow } from '@marketplace/entities/source-connection/ui';
import { OutletsStore } from '@marketplace/product-data/outlets/data-access';
import {
  OutletErrorsOptions,
  readOutletErrorsOptions,
} from '../outlet-errors-options';

/** Places where items should appear and don’t. */
@Component({
  selector: 'product-data-outlet-errors-widget',
  imports: [
    EmptyState,
    ErrorMessage,
    LoadingState,
    SourceConnectionRow,
    TextPipe,
  ],
  templateUrl: './outlet-errors-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((sourceConnections.hasValue() && !sourceConnections.value().items.length))`,
  },
})
export class OutletErrorsWidget {
  private readonly widget = injectWidget<OutletErrorsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(OutletsStore);
  protected readonly options = readOutletErrorsOptions(this.widget.options);
  protected readonly sourceConnections = this.store.list(() => ({
    sort: 'name',
    filters: { status: 'failing' },
    pageSize: this.options.count,
  }));
}
