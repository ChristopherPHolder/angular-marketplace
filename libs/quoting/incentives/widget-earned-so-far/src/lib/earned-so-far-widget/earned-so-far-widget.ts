import { Component, computed, inject } from '@angular/core';
import { Goal } from '@marketplace/core/charts/ui';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { IncentivesStore } from '@marketplace/quoting/incentives/data-access';
import {
  EarnedSoFarOptions,
  readEarnedSoFarOptions,
} from '../earned-so-far-options';

/** What of the commission has arrived. */
@Component({
  selector: 'quoting-earned-so-far-widget',
  imports: [EmptyState, ErrorMessage, Goal, LoadingState, TextPipe],
  template: `@if (payouts.hasValue()) {
      @if (!payouts.value().items.length) {
        <ds-empty-state [heading]="'No commission yet' | text" [level]="3" />
      } @else {
        @if (!label) {
          <h2>{{ options.title | text }}</h2>
        }
        <core-goal
          [label]="options.title | text"
          [value]="value()"
          [target]="target()"
          unit="money"
          reached="paid"
          open="pending"
        />
      }
    } @else if (payouts.error()) {
      <core-error-message
        message="We couldn’t load the payouts"
        (retry)="payouts.reload()"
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
    '[hidden]': `options.whenEmpty === 'hide' && ((payouts.hasValue() && !payouts.value().items.length))`,
  },
})
export class EarnedSoFarWidget {
  private readonly widget = injectWidget<EarnedSoFarOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(IncentivesStore);
  protected readonly options = readEarnedSoFarOptions(this.widget.options);
  protected readonly payouts = this.store.list(() => ({ pageSize: 100 }));
  private readonly all = computed(() =>
    this.payouts.hasValue() ? (this.payouts.value()?.items ?? []) : [],
  );
  protected readonly value = computed(() =>
    this.all()
      .filter(({ status }) => status === 'paid')
      .reduce((total, one) => total + (one.amount?.amount ?? 0), 0),
  );
  protected readonly target = computed(() =>
    this.all().reduce((total, one) => total + (one.amount?.amount ?? 0), 0),
  );
}
