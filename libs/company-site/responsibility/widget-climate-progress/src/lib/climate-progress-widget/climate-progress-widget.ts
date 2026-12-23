import { Component, computed, inject } from '@angular/core';
import { ResponsibilityStore } from '@marketplace/company-site/responsibility/data-access';
import { Goal } from '@marketplace/core/charts/ui';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  ClimateProgressOptions,
  readClimateProgressOptions,
} from '../climate-progress-options';

/** How far the company is with the goal it set for the climate. */
@Component({
  selector: 'company-site-climate-progress-widget',
  imports: [EmptyState, ErrorMessage, Goal, LoadingState, TextPipe],
  template: `@if (metrics.hasValue()) {
      @if (!metrics.value().items.length) {
        <ds-empty-state [heading]="'No goal is set yet' | text" [level]="3" />
      } @else {
        @if (!label) {
          <h2>{{ options.title | text }}</h2>
        }
        <core-goal
          [label]="options.title | text"
          [value]="value() ?? 0"
          [target]="options.target"
          reached="reached"
          open="to go"
        />
      }
    } @else if (metrics.error()) {
      <core-error-message
        message="We couldn’t load the numbers"
        (retry)="metrics.reload()"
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
    '[hidden]': `options.whenEmpty === 'hide' && ((metrics.hasValue() && !metrics.value().items.length))`,
  },
})
export class ClimateProgressWidget {
  private readonly widget = injectWidget<ClimateProgressOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(ResponsibilityStore);
  protected readonly options = readClimateProgressOptions(this.widget.options);
  protected readonly metrics = this.store.list(() => ({ pageSize: 1 }));
  protected readonly value = computed(() => {
    const metric = this.metrics.hasValue()
      ? this.metrics.value()?.items[0]
      : undefined;
    return metric && metric.value;
  });
}
