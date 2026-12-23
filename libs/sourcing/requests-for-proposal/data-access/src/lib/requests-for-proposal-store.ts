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
import { NextStep } from '@marketplace/core/processes/util';
import { DocumentLoader } from '@marketplace/entities/document/data-access';
import { Document } from '@marketplace/entities/document/model';
import {
  QuoteLoader,
  QuoteRepository,
} from '@marketplace/entities/quote/data-access';
import {
  Quote,
  QuoteDraft,
  QuoteStatus,
  nextQuoteStatuses,
} from '@marketplace/entities/quote/model';

/** What can be done here. Others may do more elsewhere. */
const STEPS: readonly NextStep<QuoteStatus>[] = [
  { value: 'accepted', label: 'Accept' },
  { value: 'declined', label: 'Decline', isFinal: true },
];

/** What became of a form somebody sent. */
export interface SentForm {
  readonly id: string;
  readonly kind: string;
  readonly about?: string;
  readonly answers: Readonly<Record<string, unknown>>;
  readonly status: string;
  readonly sentAt: string;
}

/** Formal proposals with price and terms. */
@Service()
export class RequestsForProposalStore {
  private readonly quotesLoader = inject(QuoteLoader);
  private readonly documentsLoader = inject(DocumentLoader);
  private readonly repository = inject(QuoteRepository);
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);
  private readonly version = signal(0);

  /** Quotes, a page at a time. Loads again when something changed here, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Quote> | undefined> {
    const found = this.quotesLoader.list(request);
    return reloadOn(found, this.version);
  }

  one(id: () => string | undefined): ResourceRef<Quote | undefined> {
    return this.quotesLoader.one(id);
  }

  /** How many there are, such as `count({ status: 'requested' })`. */
  count(
    filters: Readonly<Record<string, string>> = {},
  ): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  /** What can be done with this one now. */
  steps(quote: Quote): readonly NextStep<QuoteStatus>[] {
    const next = nextQuoteStatuses(quote);
    return STEPS.filter(({ value }) => next.includes(value));
  }

  async move(quote: Quote, status: QuoteStatus): Promise<Quote> {
    const moved = await this.repository.change(quote.id, { status });
    this.refresh();
    return moved;
  }

  async request(draft: QuoteDraft): Promise<Quote> {
    const quote = await this.repository.create(draft);
    this.refresh();
    return quote;
  }

  async change(id: string, changes: Partial<QuoteDraft>): Promise<Quote> {
    const quote = await this.repository.change(id, changes);
    this.refresh();
    return quote;
  }

  async remove(ids: Iterable<string>): Promise<void> {
    await Promise.all([...ids].map((id) => this.repository.remove(id)));
    this.refresh();
  }

  /** Lists that are open load again. */
  refresh(): void {
    this.version.update((version) => version + 1);
  }

  documents(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Document> | undefined> {
    return this.documentsLoader.list(request);
  }

  document(id: () => string | undefined): ResourceRef<Document | undefined> {
    return this.documentsLoader.one(id);
  }

  /**
   * Sends what somebody filled in.
   *
   * @param what the form, such as `write-a-proposal-request`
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
        kind: `sourcing/requests-for-proposal/${what}`,
        about,
        answers,
      },
    );
    this.refresh();
    return sent;
  }
}
