import { Component, computed, inject } from '@angular/core';
import { Goal } from '@marketplace/core/charts/ui';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { SavingsStore } from '@marketplace/procurement/savings/data-access';
import { TargetGapOptions, readTargetGapOptions } from '../target-gap-options';

/** How far the measured numbers are from what was planned. */
@Component({
  selector: 'procurement-target-gap-widget',
  imports: [EmptyState, ErrorMessage, Goal, LoadingState, TextPipe],
  template: `@if (metrics.hasValue()) {
      @if (!metrics.value().items.length) {
        <ds-empty-state
          [heading]="'Nothing is measured yet' | text"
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
          reached="measured"
          open="missing"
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
export class TargetGapWidget {
  private readonly widget = injectWidget<TargetGapOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(SavingsStore);
  protected readonly options = readTargetGapOptions(this.widget.options);
  protected readonly metrics = this.store.metrics(() => ({ pageSize: 100 }));
  private readonly all = computed(() =>
    this.metrics.hasValue() ? (this.metrics.value()?.items ?? []) : [],
  );
  protected readonly value = computed(() =>
    this.all().reduce((total, one) => total + (one.value ?? 0), 0),
  );
}
