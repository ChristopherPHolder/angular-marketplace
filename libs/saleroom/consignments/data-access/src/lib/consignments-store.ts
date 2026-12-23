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
  ConsignmentLoader,
  ConsignmentRepository,
} from '@marketplace/entities/consignment/data-access';
import {
  Consignment,
  ConsignmentDraft,
  ConsignmentStatus,
  nextConsignmentStatuses,
} from '@marketplace/entities/consignment/model';
import { UserLoader } from '@marketplace/entities/user/data-access';
import { User } from '@marketplace/entities/user/model';

/** What can be done here. Others may do more elsewhere. */
const STEPS: readonly NextStep<ConsignmentStatus>[] = [
  { value: 'accepted', label: 'Accept' },
  { value: 'declined', label: 'Decline', isFinal: true },
  { value: 'listed', label: 'Put it in a sale' },
  { value: 'returned', label: 'Send it back' },
];

/** Things people bring to be sold. */
@Service()
export class ConsignmentsStore {
  private readonly consignmentsLoader = inject(ConsignmentLoader);
  private readonly usersLoader = inject(UserLoader);
  private readonly repository = inject(ConsignmentRepository);
  private readonly version = signal(0);

  /** Consignments, a page at a time. Loads again when something changed here, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Consignment> | undefined> {
    const found = this.consignmentsLoader.list(request);
    return reloadOn(found, this.version);
  }

  one(id: () => string | undefined): ResourceRef<Consignment | undefined> {
    return this.consignmentsLoader.one(id);
  }

  /** How many there are, such as `count({ status: 'offered' })`. */
  count(
    filters: Readonly<Record<string, string>> = {},
  ): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  /** What can be done with this one now. */
  steps(consignment: Consignment): readonly NextStep<ConsignmentStatus>[] {
    const next = nextConsignmentStatuses(consignment);
    return STEPS.filter(({ value }) => next.includes(value));
  }

  async move(
    consignment: Consignment,
    status: ConsignmentStatus,
  ): Promise<Consignment> {
    const moved = await this.repository.change(consignment.id, { status });
    this.refresh();
    return moved;
  }

  async add(draft: ConsignmentDraft): Promise<Consignment> {
    const consignment = await this.repository.create(draft);
    this.refresh();
    return consignment;
  }

  async change(
    id: string,
    changes: Partial<ConsignmentDraft>,
  ): Promise<Consignment> {
    const consignment = await this.repository.change(id, changes);
    this.refresh();
    return consignment;
  }

  async remove(ids: Iterable<string>): Promise<void> {
    await Promise.all([...ids].map((id) => this.repository.remove(id)));
    this.refresh();
  }

  /** Lists that are open load again. */
  refresh(): void {
    this.version.update((version) => version + 1);
  }

  users(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<User> | undefined> {
    return this.usersLoader.list(request);
  }

  user(id: () => string | undefined): ResourceRef<User | undefined> {
    return this.usersLoader.one(id);
  }
}
