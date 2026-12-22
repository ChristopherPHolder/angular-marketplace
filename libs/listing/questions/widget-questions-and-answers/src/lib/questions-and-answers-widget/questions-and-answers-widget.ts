import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { QuestionsStore } from '@marketplace/listing/questions/data-access';
import { QuestionsAndAnswersCarousel } from '../questions-and-answers-carousel/questions-and-answers-carousel';
import { QuestionsAndAnswersCompact } from '../questions-and-answers-compact/questions-and-answers-compact';
import { QuestionsAndAnswersFull } from '../questions-and-answers-full/questions-and-answers-full';
import {
  QuestionsAndAnswersOptions,
  readQuestionsAndAnswersOptions,
} from '../questions-and-answers-options';
import { QuestionsAndAnswersRows } from '../questions-and-answers-rows/questions-and-answers-rows';
import { QuestionsAndAnswersSkeleton } from '../questions-and-answers-skeleton/questions-and-answers-skeleton';
import { QuestionsAndAnswersTable } from '../questions-and-answers-table/questions-and-answers-table';

/** What others asked about this listing, with the seller’s answers. */
@Component({
  selector: 'listing-questions-and-answers-widget',
  imports: [
    EmptyState,
    ErrorMessage,
    QuestionsAndAnswersCarousel,
    QuestionsAndAnswersCompact,
    QuestionsAndAnswersFull,
    QuestionsAndAnswersRows,
    QuestionsAndAnswersSkeleton,
    QuestionsAndAnswersTable,
    TextPipe,
  ],
  templateUrl: './questions-and-answers-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((questions.hasValue() && !questions.value().items.length))`,
  },
})
export class QuestionsAndAnswersWidget {
  private readonly widget = injectWidget<QuestionsAndAnswersOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(QuestionsStore);
  private readonly listingId = this.widget.context['listingId'];
  protected readonly design = this.widget.design ?? 'full';
  protected readonly options = readQuestionsAndAnswersOptions(
    this.widget.options,
  );
  protected readonly questions = this.store.list(() => ({
    sort: '-helpful',
    filters: { ...(this.listingId && { listingId: this.listingId }) },
    pageSize: this.options.count,
  }));
}
