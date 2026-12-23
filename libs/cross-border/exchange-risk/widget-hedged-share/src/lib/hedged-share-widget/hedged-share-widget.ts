import { Component, computed, inject } from '@angular/core';
import { Goal } from '@marketplace/core/charts/ui';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { ExchangeRiskStore } from '@marketplace/cross-border/exchange-risk/data-access';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  HedgedShareOptions,
  readHedgedShareOptions,
} from '../hedged-share-options';

/** How much of the money is matched. */
@Component({
  selector: 'cross-border-hedged-share-widget',
  imports: [EmptyState, ErrorMessage, Goal, LoadingState, TextPipe],
  template: `@if (bankTransactions.hasValue()) {
      @if (!bankTransactions.value().items.length) {
        <ds-empty-state [heading]="'No transactions yet' | text" [level]="3" />
      } @else {
        @if (!label) {
          <h2>{{ options.title | text }}</h2>
        }
        <core-goal
          [label]="options.title | text"
          [value]="value()"
          [target]="target()"
          reached="matched"
          open="open"
        />
      }
    } @else if (bankTransactions.error()) {
      <core-error-message
        message="We couldn’t load the bank movements"
        (retry)="bankTransactions.reload()"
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
    '[hidden]': `options.whenEmpty === 'hide' && ((bankTransactions.hasValue() && !bankTransactions.value().items.length))`,
  },
})
export class HedgedShareWidget {
  private readonly widget = injectWidget<HedgedShareOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(ExchangeRiskStore);
  protected readonly options = readHedgedShareOptions(this.widget.options);
  protected readonly bankTransactions = this.store.list(() => ({
    pageSize: 100,
  }));
  private readonly all = computed(() =>
    this.bankTransactions.hasValue()
      ? (this.bankTransactions.value()?.items ?? [])
      : [],
  );
  protected readonly value = computed(() =>
    this.all()
      .filter(({ status }) => status === 'matched')
      .reduce((total, _) => total + 1, 0),
  );
  protected readonly target = computed(() => this.all().length);
}
