import {
  DestroyRef,
  ResourceRef,
  Service,
  inject,
  untracked,
} from '@angular/core';
import { Actions } from '@marketplace/core/actions/util';
import {
  ListRequest,
  Page,
  SharedLoads,
  reloadOn,
} from '@marketplace/core/api/util';
import { KindStore, oneOf } from '@marketplace/core/kinds/data-access';
import { LiveChanges } from '@marketplace/core/realtime/util';
import { Session } from '@marketplace/core/session/util';
import { ListingLoader } from '@marketplace/entities/listing/data-access';
import { Question, QuestionDraft } from '@marketplace/entities/question/model';
import {
  QuestionLoader,
  QuestionRepository,
} from '@marketplace/entities/question/data-access';
import { QuestionsForMe } from '@marketplace/listing/questions/util';

/** What buyers ask before they buy. */
@Service()
export class QuestionsStore extends KindStore<Question, QuestionDraft> {
  protected readonly domain = 'listing/questions';
  protected readonly loader = inject(QuestionLoader);
  protected readonly repository = inject(QuestionRepository);
  /** For whoever looks after the market. */
  protected override readonly moves = ['hidden'] as const;
  protected override readonly tells = [
    {
      on: 'create',
      topic: 'question.asked',
      text: 'New question: {what}',
      value: 'text',
    },
  ] as const;
  private readonly shared = inject(SharedLoads);
  private readonly session = inject(Session);
  private readonly actions = inject(Actions);
  private readonly changes = inject(LiveChanges);
  readonly listing = oneOf(ListingLoader);

  /** Loads again when somebody else asks or answers, too. */
  override list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Question> | undefined> {
    const found = super.list(request);
    const stop = this.changes.listen(
      ({ kind, listingId }) =>
        kind === 'question' &&
        untracked(request)?.filters?.['listingId'] === listingId,
      () => found.reload(),
    );
    inject(DestroyRef).onDestroy(stop);
    return found;
  }

  /** What somebody still has to answer, and for which shop. */
  forMe(): ResourceRef<QuestionsForMe | undefined> {
    const found = this.shared.follow(() => {
      const person = this.session.user()?.id;
      return person
        ? {
            id: `questions:${this.inMarket()}:${person}`,
            loader: () =>
              this.api.get<QuestionsForMe>(
                `${this.inMarket()}/areas/listing/questions/waiting`,
              ),
          }
        : undefined;
    });
    return reloadOn(found, () => this.version());
  }

  /**
   * Asks in the name of whoever is signed in. Visitors sign in first, and their
   * question goes out afterwards.
   * @returns whether it is on its way already
   */
  async ask(listingId: string, text: string): Promise<boolean> {
    const askedById = this.session.user()?.id;
    if (!askedById) {
      const params = { listingId, text };
      await this.actions.run({ name: 'question.ask', params });
      return false;
    }
    await this.add({ listingId, text, askedById });
    return true;
  }
}
