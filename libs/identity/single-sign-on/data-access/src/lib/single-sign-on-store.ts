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
import { CompanyLoader } from '@marketplace/entities/company/data-access';
import { Company } from '@marketplace/entities/company/model';
import {
  SourceConnectionLoader,
  SourceConnectionRepository,
} from '@marketplace/entities/source-connection/data-access';
import {
  SourceConnection,
  SourceConnectionDraft,
  SourceConnectionStatus,
  nextSourceConnectionStatuses,
} from '@marketplace/entities/source-connection/model';

/** What can be done here. Others may do more elsewhere. */
const STEPS: readonly NextStep<SourceConnectionStatus>[] = [
  { value: 'connected', label: 'Connect' },
  { value: 'off', label: 'Switch off' },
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

/** Signing in with a company account. */
@Service()
export class SingleSignOnStore {
  private readonly sourceConnectionsLoader = inject(SourceConnectionLoader);
  private readonly companiesLoader = inject(CompanyLoader);
  private readonly repository = inject(SourceConnectionRepository);
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);
  private readonly version = signal(0);

  /** Connected sources, a page at a time. Loads again when something changed here, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<SourceConnection> | undefined> {
    const found = this.sourceConnectionsLoader.list(request);
    return reloadOn(found, this.version);
  }

  one(id: () => string | undefined): ResourceRef<SourceConnection | undefined> {
    return this.sourceConnectionsLoader.one(id);
  }

  /** How many there are, such as `count({ status: 'setup' })`. */
  count(
    filters: Readonly<Record<string, string>> = {},
  ): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  /** What can be done with this one now. */
  steps(
    sourceConnection: SourceConnection,
  ): readonly NextStep<SourceConnectionStatus>[] {
    const next = nextSourceConnectionStatuses(sourceConnection);
    return STEPS.filter(({ value }) => next.includes(value));
  }

  async move(
    sourceConnection: SourceConnection,
    status: SourceConnectionStatus,
  ): Promise<SourceConnection> {
    const moved = await this.repository.change(sourceConnection.id, { status });
    this.refresh();
    return moved;
  }

  async connect(draft: SourceConnectionDraft): Promise<SourceConnection> {
    const sourceConnection = await this.repository.create(draft);
    this.refresh();
    return sourceConnection;
  }

  async change(
    id: string,
    changes: Partial<SourceConnectionDraft>,
  ): Promise<SourceConnection> {
    const sourceConnection = await this.repository.change(id, changes);
    this.refresh();
    return sourceConnection;
  }

  async remove(ids: Iterable<string>): Promise<void> {
    await Promise.all([...ids].map((id) => this.repository.remove(id)));
    this.refresh();
  }

  /** Lists that are open load again. */
  refresh(): void {
    this.version.update((version) => version + 1);
  }

  companies(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Company> | undefined> {
    return this.companiesLoader.list(request);
  }

  company(id: () => string | undefined): ResourceRef<Company | undefined> {
    return this.companiesLoader.one(id);
  }

  /**
   * Sends what somebody filled in.
   *
   * @param what the form, such as `add-an-identity-provider`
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
        kind: `identity/single-sign-on/${what}`,
        about,
        answers,
      },
    );
    this.refresh();
    return sent;
  }
}
