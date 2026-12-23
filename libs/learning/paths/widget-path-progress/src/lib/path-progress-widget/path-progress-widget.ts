import { Component, computed, inject } from '@angular/core';
import { Goal } from '@marketplace/core/charts/ui';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { PathsStore } from '@marketplace/learning/paths/data-access';
import {
  PathProgressOptions,
  readPathProgressOptions,
} from '../path-progress-options';

/** How many courses of your path are done. */
@Component({
  selector: 'learning-path-progress-widget',
  imports: [EmptyState, ErrorMessage, Goal, LoadingState, TextPipe],
  template: `@if (courseProgresses.hasValue()) {
      @if (!courseProgresses.value().items.length) {
        <ds-empty-state [heading]="'You have no path yet' | text" [level]="3" />
      } @else {
        @if (!label) {
          <h2>{{ options.title | text }}</h2>
        }
        <core-goal
          [label]="options.title | text"
          [value]="value()"
          [target]="target()"
          reached="finished"
          open="to go"
        />
      }
    } @else if (courseProgresses.error()) {
      <core-error-message
        message="We couldn’t load the progress in courses"
        (retry)="courseProgresses.reload()"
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
    '[hidden]': `options.whenEmpty === 'hide' && ((courseProgresses.hasValue() && !courseProgresses.value().items.length))`,
  },
})
export class PathProgressWidget {
  private readonly widget = injectWidget<PathProgressOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(PathsStore);
  protected readonly options = readPathProgressOptions(this.widget.options);
  protected readonly courseProgresses = this.store.courseProgresses(() => ({
    pageSize: 100,
  }));
  private readonly all = computed(() =>
    this.courseProgresses.hasValue()
      ? (this.courseProgresses.value()?.items ?? [])
      : [],
  );
  protected readonly value = computed(() =>
    this.all()
      .filter(({ status }) => status === 'finished')
      .reduce((total, _) => total + 1, 0),
  );
  protected readonly target = computed(() => this.all().length);
}
