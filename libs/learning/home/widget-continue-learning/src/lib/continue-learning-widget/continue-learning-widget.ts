import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Session } from '@marketplace/core/session/util';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { CourseProgressRow } from '@marketplace/entities/course-progress/ui';
import { HomeStore } from '@marketplace/learning/home/data-access';
import {
  ContinueLearningOptions,
  readContinueLearningOptions,
} from '../continue-learning-options';

/** The courses you are in the middle of. */
@Component({
  selector: 'learning-continue-learning-widget',
  imports: [
    CourseProgressRow,
    EmptyState,
    ErrorMessage,
    LoadingState,
    TextPipe,
  ],
  templateUrl: './continue-learning-widget.html',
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
    .items {
      display: grid;
      gap: calc(var(--space) * 4);
      margin: 0;
      padding: 0;
      list-style: none;
    }
    .items {
      gap: 0;
      font-size: 0.875rem;
    }
    li {
      padding-block: calc(var(--space) * 2);
      border-block-end: 1px solid var(--color-border);
    }
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && ((courseProgresses.hasValue() && !courseProgresses.value().items.length))`,
  },
})
export class ContinueLearningWidget {
  private readonly widget = injectWidget<ContinueLearningOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(HomeStore);
  private readonly session = inject(Session);
  protected readonly options = readContinueLearningOptions(this.widget.options);
  protected readonly courseProgresses = this.store.courseProgresses(() => ({
    sort: '-seenAt',
    filters: { status: 'started', userId: this.session.user()?.id ?? '' },
    pageSize: this.options.count,
  }));
}
