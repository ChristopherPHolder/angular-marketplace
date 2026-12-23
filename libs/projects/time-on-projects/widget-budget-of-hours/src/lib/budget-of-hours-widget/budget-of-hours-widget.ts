import { Component, computed, inject } from '@angular/core';
import { Goal } from '@marketplace/core/charts/ui';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { TimeOnProjectsStore } from '@marketplace/projects/time-on-projects/data-access';
import {
  BudgetOfHoursOptions,
  readBudgetOfHoursOptions,
} from '../budget-of-hours-options';

/** How many entries are approved. */
@Component({
  selector: 'projects-budget-of-hours-widget',
  imports: [EmptyState, ErrorMessage, Goal, LoadingState, TextPipe],
  template: `@if (timeEntries.hasValue()) {
      @if (!timeEntries.value().items.length) {
        <ds-empty-state [heading]="'No time was recorded' | text" [level]="3" />
      } @else {
        @if (!label) {
          <h2>{{ options.title | text }}</h2>
        }
        <core-goal
          [label]="options.title | text"
          [value]="value()"
          [target]="target()"
          reached="approved"
          open="waiting"
        />
      }
    } @else if (timeEntries.error()) {
      <core-error-message
        message="We couldn’t load the time entries"
        (retry)="timeEntries.reload()"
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
    '[hidden]': `options.whenEmpty === 'hide' && ((timeEntries.hasValue() && !timeEntries.value().items.length))`,
  },
})
export class BudgetOfHoursWidget {
  private readonly widget = injectWidget<BudgetOfHoursOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(TimeOnProjectsStore);
  protected readonly options = readBudgetOfHoursOptions(this.widget.options);
  protected readonly timeEntries = this.store.list(() => ({ pageSize: 100 }));
  private readonly all = computed(() =>
    this.timeEntries.hasValue() ? (this.timeEntries.value()?.items ?? []) : [],
  );
  protected readonly value = computed(() =>
    this.all()
      .filter(({ status }) => status === 'approved')
      .reduce((total, _) => total + 1, 0),
  );
  protected readonly target = computed(() => this.all().length);
}
