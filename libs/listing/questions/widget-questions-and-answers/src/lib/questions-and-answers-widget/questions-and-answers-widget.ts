import { Component, computed, inject } from '@angular/core';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Session } from '@marketplace/core/session/util';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Button } from '@marketplace/design-system/button';
import { Question } from '@marketplace/entities/question/model';
import { HelpedStore } from '@marketplace/listing/parts/data-access';
import { QuestionsStore } from '@marketplace/listing/questions/data-access';
import { QuestionCard } from '@marketplace/listing/questions/ui';
import {
  QuestionsAndAnswersOptions,
  readQuestionsAndAnswersOptions,
} from '../questions-and-answers-options';

/** What others asked about this listing, with the seller’s answers. */
@Component({
  selector: 'listing-questions-and-answers-widget',
  imports: [
    Arrangement,
    Button,
    Each,
    MarketLink,
    QuestionCard,
    TextPipe,
    WidgetFrame,
  ],
  templateUrl: './questions-and-answers-widget.html',
  styles: `
    :host {
      display: block;
    }
    p {
      margin: 0;
      color: var(--color-text-muted);
    }
    a[dsButton] {
      margin-block-start: calc(var(--space) * 5);
    }
  `,
})
export class QuestionsAndAnswersWidget {
  private readonly widget = injectWidget<QuestionsAndAnswersOptions>();
  protected readonly label = this.widget.label;
  protected readonly helped = inject(HelpedStore);
  private readonly session = inject(Session);
  private readonly store = inject(QuestionsStore);
  protected readonly listingId: string | undefined =
    this.widget.context['listingId'];
  protected readonly design = this.widget.design ?? 'rows';
  protected readonly options = readQuestionsAndAnswersOptions(
    this.widget.options,
  );
  protected readonly questions = this.store.list(() => ({
    sort: '-helpful',
    filters: {
      status: 'answered',
      ...(this.listingId && { listingId: this.listingId }),
    },
    pageSize: this.options.count,
  }));
  protected readonly isEmpty = computed(
    () => this.questions.hasValue() && !this.questions.value().items.length,
  );

  protected isOwn({ askedById, answeredById }: Question): boolean {
    const person = this.session.user()?.id;
    return !!person && [askedById, answeredById].includes(person);
  }
}
