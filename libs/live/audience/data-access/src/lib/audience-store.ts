import {
  ResourceRef,
  Service,
  Signal,
  computed,
  inject,
  signal,
} from '@angular/core';
import {
  ApiClient,
  ListRequest,
  Page,
  reloadOn,
} from '@marketplace/core/api/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import { LiveShowLoader } from '@marketplace/entities/live-show/data-access';
import { LiveShow } from '@marketplace/entities/live-show/model';
import {
  QuestionLoader,
  QuestionRepository,
} from '@marketplace/entities/question/data-access';
import { Question, QuestionDraft } from '@marketplace/entities/question/model';

/** What became of a form somebody sent. */
export interface SentForm {
  readonly id: string;
  readonly kind: string;
  readonly about?: string;
  readonly answers: Readonly<Record<string, unknown>>;
  readonly status: string;
  readonly sentAt: string;
}

/** What viewers want to know. */
@Service()
export class AudienceStore {
  private readonly questionsLoader = inject(QuestionLoader);
  private readonly liveShowsLoader = inject(LiveShowLoader);
  private readonly repository = inject(QuestionRepository);
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);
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

  /** Lists that are open load again. */
  refresh(): void {
    this.version.update((version) => version + 1);
  }

  liveShows(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<LiveShow> | undefined> {
    return this.liveShowsLoader.list(request);
  }

  liveShow(id: () => string | undefined): ResourceRef<LiveShow | undefined> {
    return this.liveShowsLoader.one(id);
  }

  /**
   * Sends what somebody filled in.
   *
   * @param what the form, such as `audience-vote`
   * @param about the id of what it is about, if anything
   */
  async send(
    what: string,
    answers: Readonly<Record<string, unknown>>,
    about?: string,
  ): Promise<SentForm> {
    const sent = await this.api.post<SentForm>(
      `markets/${this.market.configuration().market}/requests`,
      {
        kind: `live/audience/${what}`,
        about,
        answers,
      },
    );
    this.refresh();
    return sent;
  }
}
