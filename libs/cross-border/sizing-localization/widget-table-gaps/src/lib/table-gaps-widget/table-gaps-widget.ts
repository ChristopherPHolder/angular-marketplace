import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { SizingLocalizationStore } from '@marketplace/cross-border/sizing-localization/data-access';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { CategoryRow } from '@marketplace/entities/category/ui';
import { TableGapsOptions, readTableGapsOptions } from '../table-gaps-options';

/** Categories without a local size table. */
@Component({
  selector: 'cross-border-table-gaps-widget',
  imports: [CategoryRow, EmptyState, ErrorMessage, LoadingState, TextPipe],
  templateUrl: './table-gaps-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((categories.hasValue() && !categories.value().items.length))`,
  },
})
export class TableGapsWidget {
  private readonly widget = injectWidget<TableGapsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(SizingLocalizationStore);
  protected readonly options = readTableGapsOptions(this.widget.options);
  protected readonly categories = this.store.categories(() => ({
    sort: 'name',
    filters: { status: 'visible' },
    pageSize: this.options.count,
  }));
}
