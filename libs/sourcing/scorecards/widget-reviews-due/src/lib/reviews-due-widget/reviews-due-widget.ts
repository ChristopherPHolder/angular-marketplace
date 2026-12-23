import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { SupplierRow } from '@marketplace/entities/supplier/ui';
import { ScorecardsStore } from '@marketplace/sourcing/scorecards/data-access';
import {
  ReviewsDueOptions,
  readReviewsDueOptions,
} from '../reviews-due-options';

/** Suppliers not looked at for the longest time. */
@Component({
  selector: 'sourcing-reviews-due-widget',
  imports: [EmptyState, ErrorMessage, LoadingState, SupplierRow, TextPipe],
  templateUrl: './reviews-due-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((suppliers.hasValue() && !suppliers.value().items.length))`,
  },
})
export class ReviewsDueWidget {
  private readonly widget = injectWidget<ReviewsDueOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(ScorecardsStore);
  protected readonly options = readReviewsDueOptions(this.widget.options);
  protected readonly suppliers = this.store.list(() => ({
    sort: 'since',
    filters: { status: 'approved' },
    pageSize: this.options.count,
  }));
}
