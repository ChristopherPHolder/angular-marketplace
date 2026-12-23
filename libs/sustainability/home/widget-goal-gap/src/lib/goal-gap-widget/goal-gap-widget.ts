import { Component, computed, inject } from '@angular/core';
import { Goal } from '@marketplace/core/charts/ui';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { HomeStore } from '@marketplace/sustainability/home/data-access';
import { GoalGapOptions, readGoalGapOptions } from '../goal-gap-options';

/** How many goals are reached. */
@Component({
  selector: 'sustainability-goal-gap-widget',
  imports: [EmptyState, ErrorMessage, Goal, LoadingState, TextPipe],
  template: `@if (goals.hasValue()) {
      @if (!goals.value().items.length) {
        <ds-empty-state [heading]="'No goals are set' | text" [level]="3" />
      } @else {
        @if (!label) {
          <h2>{{ options.title | text }}</h2>
        }
        <core-goal
          [label]="options.title | text"
          [value]="value()"
          [target]="target()"
          reached="reached"
          open="to go"
        />
      }
    } @else if (goals.error()) {
      <core-error-message
        message="We couldn’t load the goals"
        (retry)="goals.reload()"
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
    '[hidden]': `options.whenEmpty === 'hide' && ((goals.hasValue() && !goals.value().items.length))`,
  },
})
export class GoalGapWidget {
  private readonly widget = injectWidget<GoalGapOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(HomeStore);
  protected readonly options = readGoalGapOptions(this.widget.options);
  protected readonly goals = this.store.list(() => ({ pageSize: 100 }));
  private readonly all = computed(() =>
    this.goals.hasValue() ? (this.goals.value()?.items ?? []) : [],
  );
  protected readonly value = computed(() =>
    this.all()
      .filter(({ status }) => status === 'reached')
      .reduce((total, _) => total + 1, 0),
  );
  protected readonly target = computed(() => this.all().length);
}
