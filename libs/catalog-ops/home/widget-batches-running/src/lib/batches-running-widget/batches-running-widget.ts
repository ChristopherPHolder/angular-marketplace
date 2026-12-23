import { Component, inject } from '@angular/core';
import { HomeStore } from '@marketplace/catalog-ops/home/data-access';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ListingRow } from '@marketplace/entities/listing/ui';
import {
  BatchesRunningOptions,
  readBatchesRunningOptions,
} from '../batches-running-options';

/** Listings being worked on right now. */
@Component({
  selector: 'catalog-ops-batches-running-widget',
  imports: [EmptyState, ErrorMessage, ListingRow, LoadingState, TextPipe],
  templateUrl: './batches-running-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((listings.hasValue() && !listings.value().items.length))`,
  },
})
export class BatchesRunningWidget {
  private readonly widget = injectWidget<BatchesRunningOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(HomeStore);
  protected readonly options = readBatchesRunningOptions(this.widget.options);
  protected readonly listings = this.store.listings(() => ({
    sort: '-publishedAt',
    filters: { status: 'review' },
    pageSize: this.options.count,
  }));
}
