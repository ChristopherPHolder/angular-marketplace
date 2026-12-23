import { Component, computed, inject } from '@angular/core';
import { Goal } from '@marketplace/core/charts/ui';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { QuotesStore } from '@marketplace/insurance/quotes/data-access';
import {
  ConversionTodayOptions,
  readConversionTodayOptions,
} from '../conversion-today-options';

/** How many offers became cover. */
@Component({
  selector: 'insurance-conversion-today-widget',
  imports: [EmptyState, ErrorMessage, Goal, LoadingState, TextPipe],
  template: `@if (quotes.hasValue()) {
      @if (!quotes.value().items.length) {
        <ds-empty-state [heading]="'No quotes yet' | text" [level]="3" />
      } @else {
        @if (!label) {
          <h2>{{ options.title | text }}</h2>
        }
        <core-goal
          [label]="options.title | text"
          [value]="value()"
          [target]="target()"
          reached="accepted"
          open="not accepted"
        />
      }
    } @else if (quotes.error()) {
      <core-error-message
        message="We couldn’t load the quotes"
        (retry)="quotes.reload()"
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
    '[hidden]': `options.whenEmpty === 'hide' && ((quotes.hasValue() && !quotes.value().items.length))`,
  },
})
export class ConversionTodayWidget {
  private readonly widget = injectWidget<ConversionTodayOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(QuotesStore);
  protected readonly options = readConversionTodayOptions(this.widget.options);
  protected readonly quotes = this.store.list(() => ({ pageSize: 100 }));
  private readonly all = computed(() =>
    this.quotes.hasValue() ? (this.quotes.value()?.items ?? []) : [],
  );
  protected readonly value = computed(() =>
    this.all()
      .filter(({ status }) => status === 'accepted')
      .reduce((total, _) => total + 1, 0),
  );
  protected readonly target = computed(() => this.all().length);
}
