import { Component, computed, inject } from '@angular/core';
import { Goal } from '@marketplace/core/charts/ui';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { SavingsStore } from '@marketplace/procurement/savings/data-access';
import {
  SavingsThisYearOptions,
  readSavingsThisYearOptions,
} from '../savings-this-year-options';

/** What signed agreements save against the plan for the year. */
@Component({
  selector: 'procurement-savings-this-year-widget',
  imports: [EmptyState, ErrorMessage, Goal, LoadingState, TextPipe],
  template: `@if (contracts.hasValue()) {
      @if (!contracts.value().items.length) {
        <ds-empty-state
          [heading]="'No saving was written down' | text"
          [level]="3"
        />
      } @else {
        @if (!label) {
          <h2>{{ options.title | text }}</h2>
        }
        <core-goal
          [label]="options.title | text"
          [value]="value()"
          [target]="options.target"
          unit="money"
          reached="saved"
          open="to the target"
        />
      }
    } @else if (contracts.error()) {
      <core-error-message
        message="We couldn’t load the contracts"
        (retry)="contracts.reload()"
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
    '[hidden]': `options.whenEmpty === 'hide' && ((contracts.hasValue() && !contracts.value().items.length))`,
  },
})
export class SavingsThisYearWidget {
  private readonly widget = injectWidget<SavingsThisYearOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(SavingsStore);
  protected readonly options = readSavingsThisYearOptions(this.widget.options);
  protected readonly contracts = this.store.list(() => ({ pageSize: 100 }));
  private readonly all = computed(() =>
    this.contracts.hasValue() ? (this.contracts.value()?.items ?? []) : [],
  );
  protected readonly value = computed(() =>
    this.all()
      .filter(({ status }) => status === 'signed')
      .reduce((total, one) => total + (one.value?.amount ?? 0), 0),
  );
}
