import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { Link } from '@marketplace/design-system/link';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Table, TableContainer } from '@marketplace/design-system/table';
import {
  CourseProgressLabel,
  CourseProgressTitlePipe,
} from '@marketplace/entities/course-progress/ui';
import { GroupsStore } from '@marketplace/learning/groups/data-access';
import {
  OverdueCoursesOptions,
  readOverdueCoursesOptions,
} from '../overdue-courses-options';

/** Courses started long ago and not finished. */
@Component({
  selector: 'learning-overdue-courses-widget',
  imports: [
    CourseProgressLabel,
    CourseProgressTitlePipe,
    DatePipe,
    EmptyState,
    ErrorMessage,
    Link,
    LoadingState,
    MarketLink,
    NumberPipe,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './overdue-courses-widget.html',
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
    tbody th {
      font-weight: 600;
      text-align: start;
    }
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && ((courseProgresses.hasValue() && !courseProgresses.value().items.length))`,
  },
})
export class OverdueCoursesWidget {
  private readonly widget = injectWidget<OverdueCoursesOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(GroupsStore);
  protected readonly options = readOverdueCoursesOptions(this.widget.options);
  protected readonly courseProgresses = this.store.list(() => ({
    sort: 'startedAt',
    filters: { status: 'started' },
    pageSize: this.options.count,
  }));
}
