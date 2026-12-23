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
import { ArticleLoader } from '@marketplace/entities/article/data-access';
import { Article } from '@marketplace/entities/article/model';
import {
  MetricLoader,
  MetricRepository,
} from '@marketplace/entities/metric/data-access';
import { Metric, MetricDraft } from '@marketplace/entities/metric/model';

/** What became of a form somebody sent. */
export interface SentForm {
  readonly id: string;
  readonly kind: string;
  readonly about?: string;
  readonly answers: Readonly<Record<string, unknown>>;
  readonly status: string;
  readonly sentAt: string;
}

/** What the company does about its mark on the world. */
@Service()
export class ResponsibilityStore {
  private readonly metricsLoader = inject(MetricLoader);
  private readonly articlesLoader = inject(ArticleLoader);
  private readonly repository = inject(MetricRepository);
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);
  private readonly version = signal(0);

  /** Numbers, a page at a time. Loads again when something changed here, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Metric> | undefined> {
    const found = this.metricsLoader.list(request);
    return reloadOn(found, this.version);
  }

  one(id: () => string | undefined): ResourceRef<Metric | undefined> {
    return this.metricsLoader.one(id);
  }

  /** How many there are, such as `count({ id: …  })`. */
  count(
    filters: Readonly<Record<string, string>> = {},
  ): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  async add(draft: MetricDraft): Promise<Metric> {
    const metric = await this.repository.create(draft);
    this.refresh();
    return metric;
  }

  async change(id: string, changes: Partial<MetricDraft>): Promise<Metric> {
    const metric = await this.repository.change(id, changes);
    this.refresh();
    return metric;
  }

  async remove(ids: Iterable<string>): Promise<void> {
    await Promise.all([...ids].map((id) => this.repository.remove(id)));
    this.refresh();
  }

  /** Lists that are open load again. */
  refresh(): void {
    this.version.update((version) => version + 1);
  }

  articles(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Article> | undefined> {
    return this.articlesLoader.list(request);
  }

  article(id: () => string | undefined): ResourceRef<Article | undefined> {
    return this.articlesLoader.one(id);
  }

  /**
   * Sends what somebody filled in.
   *
   * @param what the form, such as `footprint-calculator`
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
        kind: `company-site/responsibility/${what}`,
        about,
        answers,
      },
    );
    this.refresh();
    return sent;
  }
}
