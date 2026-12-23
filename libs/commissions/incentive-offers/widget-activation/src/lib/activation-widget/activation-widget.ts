import { Component, computed, inject } from '@angular/core';
import { IncentiveOffersStore } from '@marketplace/commissions/incentive-offers/data-access';
import { Goal } from '@marketplace/core/charts/ui';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  ActivationOptions,
  readActivationOptions,
} from '../activation-options';

/** How many of the offers are running. */
@Component({
  selector: 'commissions-activation-widget',
  imports: [EmptyState, ErrorMessage, Goal, LoadingState, TextPipe],
  template: `@if (promotions.hasValue()) {
      @if (!promotions.value().items.length) {
        <ds-empty-state [heading]="'No offers yet' | text" [level]="3" />
      } @else {
        @if (!label) {
          <h2>{{ options.title | text }}</h2>
        }
        <core-goal
          [label]="options.title | text"
          [value]="value()"
          [target]="target()"
          reached="running"
          open="not running"
        />
      }
    } @else if (promotions.error()) {
      <core-error-message
        message="We couldn’t load the promotions"
        (retry)="promotions.reload()"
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
    '[hidden]': `options.whenEmpty === 'hide' && ((promotions.hasValue() && !promotions.value().items.length))`,
  },
})
export class ActivationWidget {
  private readonly widget = injectWidget<ActivationOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(IncentiveOffersStore);
  protected readonly options = readActivationOptions(this.widget.options);
  protected readonly promotions = this.store.list(() => ({ pageSize: 100 }));
  private readonly all = computed(() =>
    this.promotions.hasValue() ? (this.promotions.value()?.items ?? []) : [],
  );
  protected readonly value = computed(() =>
    this.all()
      .filter(({ status }) => status === 'active')
      .reduce((total, _) => total + 1, 0),
  );
  protected readonly target = computed(() => this.all().length);
}
