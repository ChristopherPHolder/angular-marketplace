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
import { ClaimLoader } from '@marketplace/entities/claim/data-access';
import { Claim } from '@marketplace/entities/claim/model';
import {
  CoverLoader,
  CoverRepository,
} from '@marketplace/entities/cover/data-access';
import {
  Cover,
  CoverDraft,
  CoverStatus,
  nextCoverStatuses,
} from '@marketplace/entities/cover/model';

/** What can be done here. Others may do more elsewhere. */
const STEPS: readonly NextStep<CoverStatus>[] = [
  { value: 'active', label: 'Make active' },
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

/** Policies sold, and what they protect. */
@Service()
export class HomeStore {
  private readonly coversLoader = inject(CoverLoader);
  private readonly claimsLoader = inject(ClaimLoader);
  private readonly repository = inject(CoverRepository);
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);
  private readonly version = signal(0);

  /** Covers, a page at a time. Loads again when something changed here, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Cover> | undefined> {
    const found = this.coversLoader.list(request);
    return reloadOn(found, this.version);
  }

  one(id: () => string | undefined): ResourceRef<Cover | undefined> {
    return this.coversLoader.one(id);
  }

  /** How many there are, such as `count({ status: 'quoted' })`. */
  count(
    filters: Readonly<Record<string, string>> = {},
  ): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  /** What can be done with this one now. */
  steps(cover: Cover): readonly NextStep<CoverStatus>[] {
    const next = nextCoverStatuses(cover);
    return STEPS.filter(({ value }) => next.includes(value));
  }

  async move(cover: Cover, status: CoverStatus): Promise<Cover> {
    const moved = await this.repository.change(cover.id, { status });
    this.refresh();
    return moved;
  }

  async add(draft: CoverDraft): Promise<Cover> {
    const cover = await this.repository.create(draft);
    this.refresh();
    return cover;
  }

  async change(id: string, changes: Partial<CoverDraft>): Promise<Cover> {
    const cover = await this.repository.change(id, changes);
    this.refresh();
    return cover;
  }

  async remove(ids: Iterable<string>): Promise<void> {
    await Promise.all([...ids].map((id) => this.repository.remove(id)));
    this.refresh();
  }

  /** Lists that are open load again. */
  refresh(): void {
    this.version.update((version) => version + 1);
  }

  claims(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Claim> | undefined> {
    return this.claimsLoader.list(request);
  }

  claim(id: () => string | undefined): ResourceRef<Claim | undefined> {
    return this.claimsLoader.one(id);
  }

  /**
   * Sends what somebody filled in.
   *
   * @param what the form, such as `issue-a-cover`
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
        kind: `insurance/home/${what}`,
        about,
        answers,
      },
    );
    this.refresh();
    return sent;
  }
}
