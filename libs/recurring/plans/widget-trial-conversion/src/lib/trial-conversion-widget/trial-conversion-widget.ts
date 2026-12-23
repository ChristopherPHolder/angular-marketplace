import { Component, computed, inject } from '@angular/core';
import { Goal } from '@marketplace/core/charts/ui';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { PlansStore } from '@marketplace/recurring/plans/data-access';
import {
  TrialConversionOptions,
  readTrialConversionOptions,
} from '../trial-conversion-options';

/** How many of the plans are open to new people. */
@Component({
  selector: 'recurring-trial-conversion-widget',
  imports: [EmptyState, ErrorMessage, Goal, LoadingState, TextPipe],
  template: `@if (plans.hasValue()) {
      @if (!plans.value().items.length) {
        <ds-empty-state [heading]="'There are no plans' | text" [level]="3" />
      } @else {
        @if (!label) {
          <h2>{{ options.title | text }}</h2>
        }
        <core-goal
          [label]="options.title | text"
          [value]="value()"
          [target]="target()"
          reached="offered"
          open="not offered"
        />
      }
    } @else if (plans.error()) {
      <core-error-message
        message="We couldn’t load the plans"
        (retry)="plans.reload()"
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
    '[hidden]': `options.whenEmpty === 'hide' && ((plans.hasValue() && !plans.value().items.length))`,
  },
})
export class TrialConversionWidget {
  private readonly widget = injectWidget<TrialConversionOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(PlansStore);
  protected readonly options = readTrialConversionOptions(this.widget.options);
  protected readonly plans = this.store.list(() => ({ pageSize: 100 }));
  private readonly all = computed(() =>
    this.plans.hasValue() ? (this.plans.value()?.items ?? []) : [],
  );
  protected readonly value = computed(() =>
    this.all()
      .filter(({ status }) => status === 'offered')
      .reduce((total, _) => total + 1, 0),
  );
  protected readonly target = computed(() => this.all().length);
}
