import {
  ResourceRef,
  Service,
  Signal,
  computed,
  inject,
  signal,
} from '@angular/core';
import { ListRequest, Page, reloadOn } from '@marketplace/core/api/util';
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
import { PeopleStore } from '@marketplace/operations/people/data-access';

/** What can be done here. Others may do more elsewhere. */
const STEPS: readonly NextStep<SellerStatus>[] = [
  { value: 'active', label: 'Make active' },
  { value: 'blocked', label: 'Block', isFinal: true },
];

/** Looking after sellers. */
@Service()
export class SellerAdminStore {
  private readonly sellersLoader = inject(SellerLoader);
  private readonly repository = inject(SellerRepository);
  private readonly people = inject(PeopleStore);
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

  /** Lists that are open load again, also where this one leaves traces. */
  refresh(): void {
    this.version.update((version) => version + 1);
    this.people.refresh();
  }
}
