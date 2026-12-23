import {
  ResourceRef,
  Service,
  Signal,
  computed,
  inject,
  resource,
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
  SellerLoader,
  SellerRepository,
} from '@marketplace/entities/seller/data-access';
import {
  Seller,
  SellerDraft,
  SellerStatus,
  nextSellerStatuses,
} from '@marketplace/entities/seller/model';
import { TaskLoader } from '@marketplace/entities/task/data-access';
import { Task } from '@marketplace/entities/task/model';

/** What can be done here. Others may do more elsewhere. */
const STEPS: readonly NextStep<SellerStatus>[] = [
  { value: 'active', label: 'Make active' },
  { value: 'blocked', label: 'Block', isFinal: true },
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

/** New sellers on the way to their first sale. */
@Service()
export class OnboardingProgramStore {
  private readonly sellersLoader = inject(SellerLoader);
  private readonly tasksLoader = inject(TaskLoader);
  private readonly repository = inject(SellerRepository);
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);
  private readonly version = signal(0);

  /** Sellers, a page at a time. Loads again when something changed here, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Seller> | undefined> {
    const found = this.sellersLoader.list(request);
    return reloadOn(found, this.version);
  }

  one(id: () => string | undefined): ResourceRef<Seller | undefined> {
    return this.sellersLoader.one(id);
  }

  /** How many there are, such as `count({ status: 'pending' })`. */
  count(
    filters: Readonly<Record<string, string>> = {},
  ): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  /** What can be done with this one now. */
  steps(seller: Seller): readonly NextStep<SellerStatus>[] {
    const next = nextSellerStatuses(seller);
    return STEPS.filter(({ value }) => next.includes(value));
  }

  async move(seller: Seller, status: SellerStatus): Promise<Seller> {
    const moved = await this.repository.change(seller.id, { status });
    this.refresh();
    return moved;
  }

  async apply(draft: SellerDraft): Promise<Seller> {
    const seller = await this.repository.create(draft);
    this.refresh();
    return seller;
  }

  async change(id: string, changes: Partial<SellerDraft>): Promise<Seller> {
    const seller = await this.repository.change(id, changes);
    this.refresh();
    return seller;
  }

  async remove(ids: Iterable<string>): Promise<void> {
    await Promise.all([...ids].map((id) => this.repository.remove(id)));
    this.refresh();
  }

  /** Lists that are open load again. */
  refresh(): void {
    this.version.update((version) => version + 1);
  }

  tasks(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Task> | undefined> {
    return this.tasksLoader.list(request);
  }

  task(id: () => string | undefined): ResourceRef<Task | undefined> {
    return this.tasksLoader.one(id);
  }

  /**
   * Sends what somebody filled in.
   *
   * @param what the form, such as `unblock-a-seller`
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
        kind: `seller-relations/onboarding-program/${what}`,
        about,
        answers,
      },
    );
    this.refresh();
    return sent;
  }

  /** What was kept for a page. An empty object when nobody changed anything. */
  settings(
    page: string,
  ): ResourceRef<Readonly<Record<string, unknown>> | undefined> {
    const path = this.settingsPath(page);
    return resource({
      id: path,
      loader: () => this.api.get<Readonly<Record<string, unknown>>>(path),
    });
  }

  async keep(
    page: string,
    values: Readonly<Record<string, unknown>>,
  ): Promise<void> {
    await this.api.put(this.settingsPath(page), values);
  }

  private settingsPath(page: string): string {
    const { market } = this.market.configuration();
    return `markets/${market}/settings/seller-relations/onboarding-program/${page}`;
  }
}
