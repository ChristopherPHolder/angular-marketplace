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
import {
  ReleaseLoader,
  ReleaseRepository,
} from '@marketplace/entities/release/data-access';
import {
  Release,
  ReleaseDraft,
  ReleaseStatus,
  nextReleaseStatuses,
} from '@marketplace/entities/release/model';
import { SourceConnectionLoader } from '@marketplace/entities/source-connection/data-access';
import { SourceConnection } from '@marketplace/entities/source-connection/model';

/** What can be done here. Others may do more elsewhere. */
const STEPS: readonly NextStep<ReleaseStatus>[] = [
  { value: 'rolling', label: 'undefined' },
  { value: 'live', label: 'Put it online' },
  { value: 'rolled-back', label: 'undefined' },
  { value: 'cancelled', label: 'Cancel', isFinal: true },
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

/** Test and live setups of the integrations. */
@Service()
export class EnvironmentsStore {
  private readonly releasesLoader = inject(ReleaseLoader);
  private readonly sourceConnectionsLoader = inject(SourceConnectionLoader);
  private readonly repository = inject(ReleaseRepository);
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);
  private readonly version = signal(0);

  /** Releases, a page at a time. Loads again when something changed here, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Release> | undefined> {
    const found = this.releasesLoader.list(request);
    return reloadOn(found, this.version);
  }

  one(id: () => string | undefined): ResourceRef<Release | undefined> {
    return this.releasesLoader.one(id);
  }

  /** How many there are, such as `count({ status: 'planned' })`. */
  count(
    filters: Readonly<Record<string, string>> = {},
  ): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  /** What can be done with this one now. */
  steps(release: Release): readonly NextStep<ReleaseStatus>[] {
    const next = nextReleaseStatuses(release);
    return STEPS.filter(({ value }) => next.includes(value));
  }

  async move(release: Release, status: ReleaseStatus): Promise<Release> {
    const moved = await this.repository.change(release.id, { status });
    this.refresh();
    return moved;
  }

  async add(draft: ReleaseDraft): Promise<Release> {
    const release = await this.repository.create(draft);
    this.refresh();
    return release;
  }

  async change(id: string, changes: Partial<ReleaseDraft>): Promise<Release> {
    const release = await this.repository.change(id, changes);
    this.refresh();
    return release;
  }

  async remove(ids: Iterable<string>): Promise<void> {
    await Promise.all([...ids].map((id) => this.repository.remove(id)));
    this.refresh();
  }

  /** Lists that are open load again. */
  refresh(): void {
    this.version.update((version) => version + 1);
  }

  sourceConnections(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<SourceConnection> | undefined> {
    return this.sourceConnectionsLoader.list(request);
  }

  sourceConnection(
    id: () => string | undefined,
  ): ResourceRef<SourceConnection | undefined> {
    return this.sourceConnectionsLoader.one(id);
  }

  /**
   * Sends what somebody filled in.
   *
   * @param what the form, such as `clone-an-environment`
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
        kind: `integrations/environments/${what}`,
        about,
        answers,
      },
    );
    this.refresh();
    return sent;
  }
}
