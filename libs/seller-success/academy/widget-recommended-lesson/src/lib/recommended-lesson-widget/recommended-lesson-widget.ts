import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { CourseCard } from '@marketplace/entities/course/ui';
import { AcademyStore } from '@marketplace/seller-success/academy/data-access';
import {
  RecommendedLessonOptions,
  readRecommendedLessonOptions,
} from '../recommended-lesson-options';

/** Courses for sellers, to start with. */
@Component({
  selector: 'seller-success-recommended-lesson-widget',
  imports: [
    Arrangement,
    CourseCard,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    TextPipe,
  ],
  templateUrl: './recommended-lesson-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((courses.hasValue() && !courses.value().items.length))`,
  },
})
export class RecommendedLessonWidget {
  private readonly widget = injectWidget<RecommendedLessonOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(AcademyStore);
  protected readonly options = readRecommendedLessonOptions(
    this.widget.options,
  );
  protected readonly courses = this.store.list(() => ({
    sort: 'title',
    filters: { status: 'published' },
    pageSize: this.options.count,
  }));
}
