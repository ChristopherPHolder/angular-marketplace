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
import { ContractsStore } from '@marketplace/documents/contracts/data-access';
import { ConversationLoader } from '@marketplace/entities/conversation/data-access';
import { Conversation } from '@marketplace/entities/conversation/model';
import {
  DocumentLoader,
  DocumentRepository,
} from '@marketplace/entities/document/data-access';
import { Document, DocumentDraft } from '@marketplace/entities/document/model';

/** What became of a form somebody sent. */
export interface SentForm {
  readonly id: string;
  readonly kind: string;
  readonly about?: string;
  readonly answers: Readonly<Record<string, unknown>>;
  readonly status: string;
  readonly sentAt: string;
}

/** Agreeing on the wording together. */
@Service()
export class NegotiationStore {
  private readonly documentsLoader = inject(DocumentLoader);
  private readonly conversationsLoader = inject(ConversationLoader);
  private readonly repository = inject(DocumentRepository);
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);
  private readonly contracts = inject(ContractsStore);
  private readonly version = signal(0);

  /** Documents, a page at a time. Loads again when something changed here, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Document> | undefined> {
    const found = this.documentsLoader.list(request);
    return reloadOn(found, this.version);
  }

  one(id: () => string | undefined): ResourceRef<Document | undefined> {
    return this.documentsLoader.one(id);
  }

  /** How many there are, such as `count({ status: 'draft' })`. */
  count(
    filters: Readonly<Record<string, string>> = {},
  ): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  async add(draft: DocumentDraft): Promise<Document> {
    const document = await this.repository.create(draft);
    this.refresh();
    return document;
  }

  async change(id: string, changes: Partial<DocumentDraft>): Promise<Document> {
    const document = await this.repository.change(id, changes);
    this.refresh();
    return document;
  }

  async remove(ids: Iterable<string>): Promise<void> {
    await Promise.all([...ids].map((id) => this.repository.remove(id)));
    this.refresh();
  }

  /** Lists that are open load again, also where this one leaves traces. */
  refresh(): void {
    this.version.update((version) => version + 1);
    this.contracts.refresh();
  }

  conversations(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Conversation> | undefined> {
    return this.conversationsLoader.list(request);
  }

  conversation(
    id: () => string | undefined,
  ): ResourceRef<Conversation | undefined> {
    return this.conversationsLoader.one(id);
  }

  /**
   * Sends what somebody filled in.
   *
   * @param what the form, such as `suggest-a-change`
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
        kind: `documents/negotiation/${what}`,
        about,
        answers,
      },
    );
    this.refresh();
    return sent;
  }
}
