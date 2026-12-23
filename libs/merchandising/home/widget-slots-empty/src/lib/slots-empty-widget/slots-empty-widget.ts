import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { CategoryRow } from '@marketplace/entities/category/ui';
import { HomeStore } from '@marketplace/merchandising/home/data-access';
import {
  SlotsEmptyOptions,
  readSlotsEmptyOptions,
} from '../slots-empty-options';

/** Categories that have too little to show. */
@Component({
  selector: 'merchandising-slots-empty-widget',
  imports: [CategoryRow, EmptyState, ErrorMessage, LoadingState, TextPipe],
  templateUrl: './slots-empty-widget.html',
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
export class SlotsEmptyWidget {
  private readonly widget = injectWidget<SlotsEmptyOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(HomeStore);
  protected readonly options = readSlotsEmptyOptions(this.widget.options);
  protected readonly categories = this.store.categories(() => ({
    sort: 'listings',
    pageSize: this.options.count,
  }));
}
