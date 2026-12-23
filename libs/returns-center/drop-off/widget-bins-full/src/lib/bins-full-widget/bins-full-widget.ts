import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { StoreRow } from '@marketplace/entities/store/ui';
import { DropOffStore } from '@marketplace/returns-center/drop-off/data-access';
import { BinsFullOptions, readBinsFullOptions } from '../bins-full-options';

/** Places that cannot take more today. */
@Component({
  selector: 'returns-center-bins-full-widget',
  imports: [EmptyState, ErrorMessage, LoadingState, StoreRow, TextPipe],
  templateUrl: './bins-full-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((stores.hasValue() && !stores.value().items.length))`,
  },
})
export class BinsFullWidget {
  private readonly widget = injectWidget<BinsFullOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(DropOffStore);
  protected readonly options = readBinsFullOptions(this.widget.options);
  protected readonly stores = this.store.list(() => ({
    sort: 'name',
    filters: { status: 'on-a-break' },
    pageSize: this.options.count,
  }));
}
