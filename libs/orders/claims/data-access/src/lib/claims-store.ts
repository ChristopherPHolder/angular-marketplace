import {
  ResourceRef,
  Service,
  Signal,
  computed,
  inject,
  signal,
} from '@angular/core';
import { ListRequest, Page, reloadOn } from '@marketplace/core/api/util';
import { Notifications } from '@marketplace/core/notifications/util';
import { NextStep } from '@marketplace/core/processes/util';
import {
  ClaimLoader,
  ClaimRepository,
} from '@marketplace/entities/claim/data-access';
import {
  Claim,
  ClaimDraft,
  ClaimStatus,
  nextClaimStatuses,
} from '@marketplace/entities/claim/model';
import { OrderLoader } from '@marketplace/entities/order/data-access';
import { Order } from '@marketplace/entities/order/model';

/** What can be done here. Others may do more elsewhere. */
const STEPS: readonly NextStep<ClaimStatus>[] = [
  { value: 'withdrawn', label: 'Withdraw', isFinal: true },
  { value: 'escalated', label: 'Ask us to decide' },
];

/** When buyer and seller can't agree. */
@Service()
export class ClaimsStore {
  private readonly claimsLoader = inject(ClaimLoader);
  private readonly ordersLoader = inject(OrderLoader);
  private readonly repository = inject(ClaimRepository);
  private readonly notifications = inject(Notifications);
  private readonly version = signal(0);

  /** Claims, a page at a time. Loads again when something changed here, or when others say so, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Claim> | undefined> {
    const found = this.claimsLoader.list(() => {
      const asked = request();
      return asked && { side: 'buying', ...asked };
    });
    return reloadOn(found, () => {
      this.version();
      this.notifications.about('claim.resolved')();
    });
  }

  one(id: () => string | undefined): ResourceRef<Claim | undefined> {
    return this.claimsLoader.one(id);
  }

  /** How many there are, such as `count({ status: 'open' })`. */
  count(
    filters: Readonly<Record<string, string>> = {},
  ): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  /** What can be done with this one now. */
  steps(claim: Claim): readonly NextStep<ClaimStatus>[] {
    const next = nextClaimStatuses(claim);
    return STEPS.filter(({ value }) => next.includes(value));
  }

  async move(claim: Claim, status: ClaimStatus): Promise<Claim> {
    const moved = await this.repository.change(claim.id, { status });
    this.refresh();
    return moved;
  }

  async open(draft: ClaimDraft): Promise<Claim> {
    const created = await this.repository.create(draft);
    this.notifications.push({
      topic: 'claim.opened',
      text: 'We passed “{what}” on to the seller',
      values: { what: created.subject },
    });
    this.refresh();
    return created;
  }

  async change(id: string, changes: Partial<ClaimDraft>): Promise<Claim> {
    const claim = await this.repository.change(id, changes);
    this.refresh();
    return claim;
  }

  /** Lists that are open load again. */
  refresh(): void {
    this.version.update((version) => version + 1);
  }

  orders(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Order> | undefined> {
    return this.ordersLoader.list(() => {
      const asked = request();
      return asked && { side: 'buying', ...asked };
    });
  }

  order(id: () => string | undefined): ResourceRef<Order | undefined> {
    return this.ordersLoader.one(id);
  }
}
