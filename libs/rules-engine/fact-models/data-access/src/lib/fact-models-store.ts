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
import { BusinessRuleLoader } from '@marketplace/entities/business-rule/data-access';
import { BusinessRule } from '@marketplace/entities/business-rule/model';
import {
  DocumentLoader,
  DocumentRepository,
} from '@marketplace/entities/document/data-access';
import {
  Document,
  DocumentDraft,
  DocumentStatus,
  nextDocumentStatuses,
} from '@marketplace/entities/document/model';

/** What can be done here. Others may do more elsewhere. */
const STEPS: readonly NextStep<DocumentStatus>[] = [
  { value: 'review', label: 'Send for review' },
  { value: 'final', label: 'Make final' },
  { value: 'archived', label: 'Archive' },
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

/** The things a rule is allowed to know about. */
@Service()
export class FactModelsStore {
  private readonly documentsLoader = inject(DocumentLoader);
  private readonly businessRulesLoader = inject(BusinessRuleLoader);
  private readonly repository = inject(DocumentRepository);
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);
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

  /** What can be done with this one now. */
  steps(document: Document): readonly NextStep<DocumentStatus>[] {
    const next = nextDocumentStatuses(document);
    return STEPS.filter(({ value }) => next.includes(value));
  }

  async move(document: Document, status: DocumentStatus): Promise<Document> {
    const moved = await this.repository.change(document.id, { status });
    this.refresh();
    return moved;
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

  /** Lists that are open load again. */
  refresh(): void {
    this.version.update((version) => version + 1);
  }

  businessRules(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<BusinessRule> | undefined> {
    return this.businessRulesLoader.list(request);
  }

  businessRule(
    id: () => string | undefined,
  ): ResourceRef<BusinessRule | undefined> {
    return this.businessRulesLoader.one(id);
  }

  /**
   * Sends what somebody filled in.
   *
   * @param what the form, such as `define-a-fact-type`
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
        kind: `rules-engine/fact-models/${what}`,
        about,
        answers,
      },
    );
    this.refresh();
    return sent;
  }
}
