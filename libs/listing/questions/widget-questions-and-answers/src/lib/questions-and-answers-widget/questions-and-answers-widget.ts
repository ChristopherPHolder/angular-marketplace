import { Component, inject } from '@angular/core';
import { KindCard, KindRow } from '@marketplace/core/kinds/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { QUESTION_KIND } from '@marketplace/entities/question/model';
import { QUESTION_VIEWS } from '@marketplace/entities/question/ui';
import { QuestionsStore } from '@marketplace/listing/questions/data-access';
import {
  QuestionsAndAnswersOptions,
  readQuestionsAndAnswersOptions,
} from '../questions-and-answers-options';

/** What others asked about this listing, with the seller’s answers. */
@Component({
  selector: 'listing-questions-and-answers-widget',
  imports: [Arrangement, Each, KindCard, KindRow, TextPipe, WidgetFrame],
  templateUrl: './questions-and-answers-widget.html',
  styles: `
    :host {
      display: block;
    }
  `,
})
export class QuestionsAndAnswersWidget {
  protected readonly questionViews = QUESTION_VIEWS;
  protected readonly questionKind = QUESTION_KIND;
  private readonly widget = injectWidget<QuestionsAndAnswersOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(QuestionsStore);
  private readonly listingId = this.widget.context['listingId'];
  protected readonly design = this.widget.design ?? 'rows';
  protected readonly options = readQuestionsAndAnswersOptions(
    this.widget.options,
  );
  protected readonly questions = this.store.list(() => ({
    sort: '-helpful',
    filters: { ...(this.listingId && { listingId: this.listingId }) },
    pageSize: this.options.count,
  }));
}
