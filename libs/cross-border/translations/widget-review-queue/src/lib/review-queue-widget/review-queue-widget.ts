import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { TranslationsStore } from '@marketplace/cross-border/translations/data-access';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { TaskRow } from '@marketplace/entities/task/ui';
import {
  ReviewQueueOptions,
  readReviewQueueOptions,
} from '../review-queue-options';

/** Translations waiting to be read. */
@Component({
  selector: 'cross-border-review-queue-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    TaskRow,
    TextPipe,
  ],
  templateUrl: './review-queue-widget.html',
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
export class ReviewQueueWidget {
  private readonly widget = injectWidget<ReviewQueueOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(TranslationsStore);
  protected readonly options = readReviewQueueOptions(this.widget.options);
  protected readonly tasks = this.store.tasks(() => ({
    sort: 'dueAt',
    filters: { status: 'waiting' },
    pageSize: this.options.count,
  }));
}
