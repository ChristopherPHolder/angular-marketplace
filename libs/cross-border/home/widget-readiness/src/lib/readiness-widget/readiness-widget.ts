import { Component, computed, inject } from '@angular/core';
import { Goal } from '@marketplace/core/charts/ui';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { HomeStore } from '@marketplace/cross-border/home/data-access';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ReadinessOptions, readReadinessOptions } from '../readiness-options';

/** How many countries are open. */
@Component({
  selector: 'cross-border-readiness-widget',
  imports: [EmptyState, ErrorMessage, Goal, LoadingState, TextPipe],
  template: `@if (markets.hasValue()) {
      @if (!markets.value().items.length) {
        <ds-empty-state [heading]="'No markets yet' | text" [level]="3" />
      } @else {
        @if (!label) {
          <h2>{{ options.title | text }}</h2>
        }
        <core-goal
          [label]="options.title | text"
          [value]="value()"
          [target]="target()"
          reached="live"
          open="preparing"
        />
      }
    } @else if (markets.error()) {
      <core-error-message
        message="We couldn’t load the markets"
        (retry)="markets.reload()"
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
    '[hidden]': `options.whenEmpty === 'hide' && ((markets.hasValue() && !markets.value().items.length))`,
  },
})
export class ReadinessWidget {
  private readonly widget = injectWidget<ReadinessOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(HomeStore);
  protected readonly options = readReadinessOptions(this.widget.options);
  protected readonly markets = this.store.list(() => ({ pageSize: 100 }));
  private readonly all = computed(() =>
    this.markets.hasValue() ? (this.markets.value()?.items ?? []) : [],
  );
  protected readonly value = computed(() =>
    this.all()
      .filter(({ status }) => status === 'live')
      .reduce((total, _) => total + 1, 0),
  );
  protected readonly target = computed(() => this.all().length);
}
