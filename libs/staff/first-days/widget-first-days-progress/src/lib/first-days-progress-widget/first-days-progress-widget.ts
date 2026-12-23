import { Component, computed, inject } from '@angular/core';
import { Goal } from '@marketplace/core/charts/ui';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Session } from '@marketplace/core/session/util';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { FirstDaysStore } from '@marketplace/staff/first-days/data-access';
import {
  FirstDaysProgressOptions,
  readFirstDaysProgressOptions,
} from '../first-days-progress-options';

/** How much of the plan for the first days is done. */
@Component({
  selector: 'staff-first-days-progress-widget',
  imports: [EmptyState, ErrorMessage, Goal, LoadingState, TextPipe],
  template: `@if (tasks.hasValue()) {
      @if (!tasks.value().items.length) {
        <ds-empty-state
          [heading]="'There is no plan for your first days' | text"
          [level]="3"
        />
      } @else {
        @if (!label) {
          <h2>{{ options.title | text }}</h2>
        }
        <core-goal
          [label]="options.title | text"
          [value]="value()"
          [target]="target()"
          reached="done"
          open="to go"
        />
      }
    } @else if (tasks.error()) {
      <core-error-message
        message="We couldn’t load the tasks"
        (retry)="tasks.reload()"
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
    '[hidden]': `options.whenEmpty === 'hide' && ((tasks.hasValue() && !tasks.value().items.length))`,
  },
})
export class FirstDaysProgressWidget {
  private readonly widget = injectWidget<FirstDaysProgressOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(FirstDaysStore);
  private readonly session = inject(Session);
  protected readonly options = readFirstDaysProgressOptions(
    this.widget.options,
  );
  protected readonly tasks = this.store.list(() => ({
    filters: { assigneeId: this.session.user()?.id ?? '' },
    pageSize: 100,
  }));
  private readonly all = computed(() =>
    this.tasks.hasValue() ? (this.tasks.value()?.items ?? []) : [],
  );
  protected readonly value = computed(() =>
    this.all()
      .filter(({ status }) => status === 'done')
      .reduce((total, _) => total + 1, 0),
  );
  protected readonly target = computed(() => this.all().length);
}
