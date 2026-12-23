import { Component, computed, inject } from '@angular/core';
import { Goal } from '@marketplace/core/charts/ui';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { HomeStore } from '@marketplace/quoting/home/data-access';
import { WinRateOptions, readWinRateOptions } from '../win-rate-options';

/** How many of the offers were accepted. */
@Component({
  selector: 'quoting-win-rate-widget',
  imports: [EmptyState, ErrorMessage, Goal, LoadingState, TextPipe],
  template: `@if (quotes.hasValue()) {
      @if (!quotes.value().items.length) {
        <ds-empty-state
          [heading]="'No offer was answered' | text"
          [level]="3"
        />
      } @else {
        @if (!label) {
          <h2>{{ options.title | text }}</h2>
        }
        <core-goal
          [label]="options.title | text"
          [value]="value()"
          [target]="target()"
          reached="won"
          open="not won"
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
export class WinRateWidget {
  private readonly widget = injectWidget<WinRateOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(HomeStore);
  protected readonly options = readWinRateOptions(this.widget.options);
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
