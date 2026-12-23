import { Component, computed, inject } from '@angular/core';
import { Goal } from '@marketplace/core/charts/ui';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ABTestsStore } from '@marketplace/personalization/a-b-tests/data-access';
import {
  SampleProgressOptions,
  readSampleProgressOptions,
} from '../sample-progress-options';

/** How many of the tests have enough data. */
@Component({
  selector: 'personalization-sample-progress-widget',
  imports: [EmptyState, ErrorMessage, Goal, LoadingState, TextPipe],
  template: `@if (experiments.hasValue()) {
      @if (!experiments.value().items.length) {
        <ds-empty-state [heading]="'No test yet' | text" [level]="3" />
      } @else {
        @if (!label) {
          <h2>{{ options.title | text }}</h2>
        }
        <core-goal
          [label]="options.title | text"
          [value]="value()"
          [target]="target()"
          reached="finished"
          open="still collecting"
        />
      }
    } @else if (experiments.error()) {
      <core-error-message
        message="We couldn’t load the experiments"
        (retry)="experiments.reload()"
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
    '[hidden]': `options.whenEmpty === 'hide' && ((experiments.hasValue() && !experiments.value().items.length))`,
  },
})
export class SampleProgressWidget {
  private readonly widget = injectWidget<SampleProgressOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(ABTestsStore);
  protected readonly options = readSampleProgressOptions(this.widget.options);
  protected readonly experiments = this.store.list(() => ({ pageSize: 100 }));
  private readonly all = computed(() =>
    this.experiments.hasValue() ? (this.experiments.value()?.items ?? []) : [],
  );
  protected readonly value = computed(() =>
    this.all()
      .filter(({ status }) => status === 'finished')
      .reduce((total, _) => total + 1, 0),
  );
  protected readonly target = computed(() => this.all().length);
}
