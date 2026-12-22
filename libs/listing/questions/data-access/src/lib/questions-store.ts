import {
  ResourceRef,
  Service,
  Signal,
  computed,
  inject,
  signal,
} from '@angular/core';
import { ListRequest, Page } from '@marketplace/core/api/util';
import { Notifications } from '@marketplace/core/notifications/util';
import {
  QuestionLoader,
  QuestionRepository,
} from '@marketplace/entities/question/data-access';
import { Question, QuestionDraft } from '@marketplace/entities/question/model';

/** What buyers ask before they buy. */
@Service()
export class QuestionsStore {
  private readonly questionsLoader = inject(QuestionLoader);
  private readonly repository = inject(QuestionRepository);
  private readonly notifications = inject(Notifications);
  private readonly version = signal(0);

  /** Questions, a page at a time. Loads again when something changed here. */
  list(
    request: () => ListRequest = () => ({}),
  ): ResourceRef<Page<Question> | undefined> {
    return this.questionsLoader.list(() => {
      this.version();
      return { ...request() };
    });
  }

  one(id: () => string | undefined): ResourceRef<Question | undefined> {
    return this.questionsLoader.one(id);
  }

  /** How many there are, such as `count({ status: 'open' })`. */
  count(
    filters: Readonly<Record<string, string>> = {},
  ): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  async create(draft: QuestionDraft): Promise<Question> {
    const created = await this.repository.create(draft);
    this.refresh();
    return created;
  }

  async change(id: string, changes: Partial<QuestionDraft>): Promise<Question> {
    const changed = await this.repository.change(id, changes);
    this.refresh();
    return changed;
  }

  async remove(ids: Iterable<string>): Promise<void> {
    await Promise.all([...ids].map((id) => this.repository.remove(id)));
    this.refresh();
  }

  /** Lists that are open load again. */
  refresh(): void {
    this.version.update((version) => version + 1);
  }

  /** The seller should answer it soon. */
  tellQuestion(question: Question): void {
    this.notifications.push({
      topic: 'question.asked',
      text: 'New question: {what}',
      values: { what: question.text },
    });
  }
}
