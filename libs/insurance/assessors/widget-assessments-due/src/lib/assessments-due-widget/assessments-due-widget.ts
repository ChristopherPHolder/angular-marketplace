import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { TaskRow } from '@marketplace/entities/task/ui';
import { AssessorsStore } from '@marketplace/insurance/assessors/data-access';
import {
  AssessmentsDueOptions,
  readAssessmentsDueOptions,
} from '../assessments-due-options';

/** Visits that have to happen. */
@Component({
  selector: 'insurance-assessments-due-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    TaskRow,
    TextPipe,
  ],
  templateUrl: './assessments-due-widget.html',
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
export class AssessmentsDueWidget {
  private readonly widget = injectWidget<AssessmentsDueOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(AssessorsStore);
  protected readonly options = readAssessmentsDueOptions(this.widget.options);
  protected readonly tasks = this.store.tasks(() => ({
    sort: 'dueAt',
    filters: { status: 'doing' },
    pageSize: this.options.count,
  }));
}
