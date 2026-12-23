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
  ContractLoader,
  ContractRepository,
} from '@marketplace/entities/contract/data-access';
import {
  Contract,
  ContractDraft,
  ContractStatus,
  nextContractStatuses,
} from '@marketplace/entities/contract/model';
import { PromotionLoader } from '@marketplace/entities/promotion/data-access';
import { Promotion } from '@marketplace/entities/promotion/model';

/** What can be done here. Others may do more elsewhere. */
const STEPS: readonly NextStep<ContractStatus>[] = [
  { value: 'active', label: 'Make active' },
  { value: 'ended', label: 'End it', isFinal: true },
];

/** Discounts promised in writing. */
@Service()
export class DiscountAgreementsStore {
  private readonly contractsLoader = inject(ContractLoader);
  private readonly promotionsLoader = inject(PromotionLoader);
  private readonly repository = inject(ContractRepository);
  private readonly version = signal(0);

  /** Contracts, a page at a time. Loads again when something changed here, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Contract> | undefined> {
    const found = this.contractsLoader.list(request);
    return reloadOn(found, this.version);
  }

  one(id: () => string | undefined): ResourceRef<Contract | undefined> {
    return this.contractsLoader.one(id);
  }

  /** How many there are, such as `count({ status: 'draft' })`. */
  count(
    filters: Readonly<Record<string, string>> = {},
  ): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  /** What can be done with this one now. */
  steps(contract: Contract): readonly NextStep<ContractStatus>[] {
    const next = nextContractStatuses(contract);
    return STEPS.filter(({ value }) => next.includes(value));
  }

  async move(contract: Contract, status: ContractStatus): Promise<Contract> {
    const moved = await this.repository.change(contract.id, { status });
    this.refresh();
    return moved;
  }

  async add(draft: ContractDraft): Promise<Contract> {
    const contract = await this.repository.create(draft);
    this.refresh();
    return contract;
  }

  async change(id: string, changes: Partial<ContractDraft>): Promise<Contract> {
    const contract = await this.repository.change(id, changes);
    this.refresh();
    return contract;
  }

  async remove(ids: Iterable<string>): Promise<void> {
    await Promise.all([...ids].map((id) => this.repository.remove(id)));
    this.refresh();
  }

  /** Lists that are open load again. */
  refresh(): void {
    this.version.update((version) => version + 1);
  }

  promotions(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Promotion> | undefined> {
    return this.promotionsLoader.list(request);
  }

  promotion(id: () => string | undefined): ResourceRef<Promotion | undefined> {
    return this.promotionsLoader.one(id);
  }
}
