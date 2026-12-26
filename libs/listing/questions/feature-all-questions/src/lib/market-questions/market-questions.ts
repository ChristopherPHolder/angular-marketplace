import { Component, computed, inject } from '@angular/core';
import { keepShowing } from '@marketplace/core/api/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MovingList } from '@marketplace/core/motion/ui';
import { injectListAddress } from '@marketplace/core/navigation/data-access';
import { Session } from '@marketplace/core/session/util';
import { ListEmpty, ListPages, ListToolbar } from '@marketplace/core/tables/ui';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { QuestionsStore } from '@marketplace/listing/questions/data-access';
import { QuestionItem } from '../question-item/question-item';

/**
 * What waits for whoever looks: questions about what they sell, and their own. Then
 * everything that was answered here, to search through.
 */
@Component({
  selector: 'listing-market-questions',
  imports: [
    ErrorMessage,
    ListEmpty,
    ListPages,
    ListToolbar,
    LoadingState,
    MovingList,
    QuestionItem,
    TextPipe,
  ],
  templateUrl: './market-questions.html',
  styleUrl: './market-questions.scss',
})
export class MarketQuestions {
  private readonly store = inject(QuestionsStore);
  private readonly session = inject(Session);

  private readonly forMe = this.store.forMe();
  protected readonly waiting = computed(() =>
    this.forMe.hasValue() ? this.forMe.value().waiting : [],
  );
  private readonly asked = this.store.list(() => {
    const askedById = this.session.user()?.id;
    return askedById
      ? { filters: { askedById, status: 'open,answered' }, pageSize: 3 }
      : undefined;
  });
  protected readonly mine = computed(() =>
    this.asked.hasValue() ? this.asked.value().items : [],
  );

  protected readonly address = injectListAddress({
    sort: '-helpful',
    always: { status: 'answered' },
    pageSize: 10,
  });
  protected readonly orders = [
    { value: '-helpful', label: 'Most helpful first' },
    { value: '-askedAt', label: 'Newest first' },
  ];
  protected readonly questions = keepShowing(
    this.store.list(this.address.request),
  );
}
