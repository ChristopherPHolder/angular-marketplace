import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ReviewRow } from '@marketplace/entities/review/ui';
import { CustomerRatingsStore } from '@marketplace/field-service/customer-ratings/data-access';
import { PraiseOptions, readPraiseOptions } from '../praise-options';

/** The best ratings first. */
@Component({
  selector: 'field-service-praise-widget',
  imports: [EmptyState, ErrorMessage, LoadingState, ReviewRow, TextPipe],
  templateUrl: './praise-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((reviews.hasValue() && !reviews.value().items.length))`,
  },
})
export class PraiseWidget {
  private readonly widget = injectWidget<PraiseOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(CustomerRatingsStore);
  protected readonly options = readPraiseOptions(this.widget.options);
  protected readonly reviews = this.store.list(() => ({
    sort: '-rating',
    filters: { status: 'published' },
    pageSize: this.options.count,
  }));
}
