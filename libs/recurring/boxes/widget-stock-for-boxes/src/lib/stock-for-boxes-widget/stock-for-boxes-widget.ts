import { Component, computed, inject } from '@angular/core';
import { Goal } from '@marketplace/core/charts/ui';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { BoxesStore } from '@marketplace/recurring/boxes/data-access';
import {
  StockForBoxesOptions,
  readStockForBoxesOptions,
} from '../stock-for-boxes-options';

/** The share of box items that can be shipped. */
@Component({
  selector: 'recurring-stock-for-boxes-widget',
  imports: [EmptyState, ErrorMessage, Goal, LoadingState, TextPipe],
  template: `@if (items.hasValue()) {
      @if (!items.value().items.length) {
        <ds-empty-state [heading]="'No item is listed' | text" [level]="3" />
      } @else {
        @if (!label) {
          <h2>{{ options.title | text }}</h2>
        }
        <core-goal
          [label]="options.title | text"
          [value]="value()"
          [target]="target()"
          reached="ready"
          open="missing"
        />
      }
    } @else if (items.error()) {
      <core-error-message
        message="We couldn’t load the items"
        (retry)="items.reload()"
      />
    } @else {
      <ds-loading-state like="bar" [label]="'Loading' | text" />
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
    '[hidden]': `options.whenEmpty === 'hide' && ((items.hasValue() && !items.value().items.length))`,
  },
})
export class StockForBoxesWidget {
  private readonly widget = injectWidget<StockForBoxesOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(BoxesStore);
  protected readonly options = readStockForBoxesOptions(this.widget.options);
  protected readonly items = this.store.items(() => ({ pageSize: 100 }));
  private readonly all = computed(() =>
    this.items.hasValue() ? (this.items.value()?.items ?? []) : [],
  );
  protected readonly value = computed(() =>
    this.all()
      .filter(({ status }) => status === 'approved')
      .reduce((total, _) => total + 1, 0),
  );
  protected readonly target = computed(() => this.all().length);
}
