import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Session } from '@marketplace/core/session/util';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { TrainingRow } from '@marketplace/entities/training/ui';
import { TrainingStore } from '@marketplace/staff/training/data-access';
import {
  TrainingDueOptions,
  readTrainingDueOptions,
} from '../training-due-options';

/** Courses somebody still has to take, the most urgent first. */
@Component({
  selector: 'staff-training-due-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    TextPipe,
    TrainingRow,
  ],
  templateUrl: './training-due-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((trainings.hasValue() && !trainings.value().items.length))`,
  },
})
export class TrainingDueWidget {
  private readonly widget = injectWidget<TrainingDueOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(TrainingStore);
  private readonly session = inject(Session);
  protected readonly options = readTrainingDueOptions(this.widget.options);
  protected readonly trainings = this.store.list(() => ({
    sort: 'dueAt',
    filters: { status: 'open', userId: this.session.user()?.id ?? '' },
    pageSize: this.options.count,
  }));
}
