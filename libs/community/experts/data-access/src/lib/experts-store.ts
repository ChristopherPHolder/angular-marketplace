import {
  ResourceRef,
  Service,
  Signal,
  computed,
  inject,
  signal,
} from '@angular/core';
import { MembersStore } from '@marketplace/community/members/data-access';
import { ListRequest, Page, reloadOn } from '@marketplace/core/api/util';
import {
  QuestionLoader,
  QuestionRepository,
} from '@marketplace/entities/question/data-access';
import { Question, QuestionDraft } from '@marketplace/entities/question/model';

/** People who really know. */
@Service()
export class ExpertsStore {
  private readonly questionsLoader = inject(QuestionLoader);
  private readonly repository = inject(QuestionRepository);
  private readonly members = inject(MembersStore);
  private readonly version = signal(0);

  /** Questions, a page at a time. Loads again when something changed here, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Question> | undefined> {
    const found = this.questionsLoader.list(request);
    return reloadOn(found, this.version);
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

  async ask(draft: QuestionDraft): Promise<Question> {
    const question = await this.repository.create(draft);
    this.refresh();
    return question;
  }

  async change(id: string, changes: Partial<QuestionDraft>): Promise<Question> {
    const question = await this.repository.change(id, changes);
    this.refresh();
    return question;
  }

  async remove(ids: Iterable<string>): Promise<void> {
    await Promise.all([...ids].map((id) => this.repository.remove(id)));
    this.refresh();
  }

  /** Lists that are open load again, also where this one leaves traces. */
  refresh(): void {
    this.version.update((version) => version + 1);
    this.members.refresh();
  }
}
