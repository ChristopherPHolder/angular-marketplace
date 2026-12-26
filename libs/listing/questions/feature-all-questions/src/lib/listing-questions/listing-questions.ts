import { Component, computed, inject, input, signal } from '@angular/core';
import { keepShowing } from '@marketplace/core/api/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MovingList } from '@marketplace/core/motion/ui';
import { Session } from '@marketplace/core/session/util';
import { ListEmpty } from '@marketplace/core/tables/ui';
import { Alert } from '@marketplace/design-system/alert';
import { Button } from '@marketplace/design-system/button';
import { FormField } from '@marketplace/design-system/form-field';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Textarea } from '@marketplace/design-system/textarea';
import { ListingHorizontalCard } from '@marketplace/entities/listing/ui';
import {
  Question,
  mostUsefulQuestions,
} from '@marketplace/entities/question/model';
import { QuestionsStore } from '@marketplace/listing/questions/data-access';
import { questionsLike } from '@marketplace/listing/questions/util';
import { QuestionItem } from '../question-item/question-item';

/** Nobody goes through more. */
const MOST = 100;

/**
 * What people ask about one listing. While somebody writes their question, the
 * answers that are there already move up, so many never have to send it.
 */
@Component({
  selector: 'listing-listing-questions',
  imports: [
    Alert,
    Button,
    ErrorMessage,
    FormField,
    ListEmpty,
    ListingHorizontalCard,
    LoadingState,
    MovingList,
    QuestionItem,
    TextPipe,
    Textarea,
  ],
  templateUrl: './listing-questions.html',
  styleUrl: './listing-questions.scss',
})
export class ListingQuestions {
  /** Lists begin before anybody can set it, and wait until somebody does. */
  readonly listingId = input<string>();

  private readonly store = inject(QuestionsStore);
  private readonly session = inject(Session);

  protected readonly listing = this.store.listing(this.listingId);
  private readonly forMe = this.store.forMe();
  /** Whoever sells it answers, and has nothing to ask. */
  protected readonly isSeller = computed(() => {
    const shop = this.forMe.hasValue() ? this.forMe.value().sellerId : '';
    return (
      !!shop &&
      this.listing.hasValue() &&
      this.listing.value().sellerId === shop
    );
  });

  protected readonly questions = keepShowing(
    this.store.list(() => {
      const listingId = this.listingId();
      return listingId
        ? {
            filters: { listingId, status: 'open,answered' },
            pageSize: MOST,
          }
        : undefined;
    }),
  );
  private readonly all = computed(() =>
    this.questions.hasValue() ? this.questions.value().items : [],
  );
  protected readonly written = signal('');
  /** Undefined until there is something to compare with. */
  protected readonly alike = computed(() =>
    questionsLike(this.all(), this.written()),
  );
  protected readonly shown = computed(() => {
    const isFirst = (question: Question) =>
      question.status === 'open' &&
      (this.isSeller() || question.askedById === this.session.user()?.id);
    const all = this.all();
    return (
      this.alike() ?? [
        ...all.filter(isFirst),
        ...mostUsefulQuestions(
          all.filter((question) => !isFirst(question)),
          MOST,
        ),
      ]
    );
  });

  protected readonly asking = new Attempt();
  protected readonly wasSent = signal(false);

  protected write(text: string): void {
    this.written.set(text);
    if (text) this.wasSent.set(false);
  }

  protected async ask(event: Event): Promise<void> {
    event.preventDefault();
    const listingId = this.listingId();
    const text = this.written().trim();
    if (!listingId || !text) return;
    await this.asking.run(async () => {
      if (!(await this.store.ask(listingId, text))) return;
      this.written.set('');
      this.wasSent.set(true);
    });
  }
}
