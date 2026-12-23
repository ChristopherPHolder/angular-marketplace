import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { MetricRow } from '@marketplace/entities/metric/ui';
import { SynonymsStore } from '@marketplace/merchandising/synonyms/data-access';
import {
  NoResultsTodayOptions,
  readNoResultsTodayOptions,
} from '../no-results-today-options';

/** Counts of searches without an answer. */
@Component({
  selector: 'merchandising-no-results-today-widget',
  imports: [EmptyState, ErrorMessage, LoadingState, MetricRow, TextPipe],
  templateUrl: './no-results-today-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((metrics.hasValue() && !metrics.value().items.length))`,
  },
})
export class NoResultsTodayWidget {
  private readonly widget = injectWidget<NoResultsTodayOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(SynonymsStore);
  protected readonly options = readNoResultsTodayOptions(this.widget.options);
  protected readonly metrics = this.store.metrics(() => ({
    sort: '-value',
    pageSize: this.options.count,
  }));
}
