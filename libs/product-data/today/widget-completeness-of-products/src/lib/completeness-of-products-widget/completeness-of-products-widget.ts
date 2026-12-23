import { Component, computed, inject } from '@angular/core';
import { Score } from '@marketplace/core/charts/ui';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { TodayStore } from '@marketplace/product-data/today/data-access';
import {
  CompletenessOfProductsOptions,
  readCompletenessOfProductsOptions,
} from '../completeness-of-products-options';
import { CompletenessOfProductsPart } from '../completeness-of-products-part';

/** How complete the descriptions of items are. */
@Component({
  selector: 'product-data-completeness-of-products-widget',
  imports: [EmptyState, ErrorMessage, LoadingState, Score, TextPipe],
  template: `@if (items.hasValue()) {
      @if (!parts().length) {
        <ds-empty-state
          [heading]="'There are no items yet' | text"
          [level]="3"
        />
      } @else {
        @if (!label) {
          <h2>{{ options.title | text }}</h2>
        }
        <core-score
          [label]="options.title | text"
          [score]="score()"
          [verdict]="verdict()"
          [parts]="parts()"
        />
      }
    } @else if (items.error()) {
      <core-error-message
        message="We couldn’t load the items"
        (retry)="items.reload()"
      />
    } @else {
      <ds-loading-state like="row" [label]="'Loading' | text" />
    }`,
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
    '[hidden]': `options.whenEmpty === 'hide' && ((items.hasValue() && !parts().length))`,
  },
})
export class CompletenessOfProductsWidget {
  private readonly widget = injectWidget<CompletenessOfProductsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(TodayStore);
  protected readonly options = readCompletenessOfProductsOptions(
    this.widget.options,
  );
  protected readonly items = this.store.list(() => ({
    sort: 'completeness',
    pageSize: 8,
  }));
  protected readonly parts = computed(
    (): readonly CompletenessOfProductsPart[] =>
      (this.items.hasValue() ? (this.items.value()?.items ?? []) : []).map(
        ({ name, completeness }) => ({
          name,
          share: completeness,
          text: 'How much of it is filled in',
        }),
      ),
  );
  protected readonly score = computed(() => {
    const parts = this.parts();
    return Math.round(
      parts.reduce((sum, { share }) => sum + share, 0) / (parts.length || 1),
    );
  });
  protected readonly verdict = computed(() =>
    this.score() >= 75
      ? 'Almost everything is there'
      : this.score() >= 50
        ? 'Most of it is there'
        : 'Much is still missing',
  );
}
