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
  PartnerLoader,
  PartnerRepository,
} from '@marketplace/entities/partner/data-access';
import {
  Partner,
  PartnerDraft,
  PartnerStatus,
  nextPartnerStatuses,
} from '@marketplace/entities/partner/model';

/** What can be done here. Others may do more elsewhere. */
const STEPS: readonly NextStep<PartnerStatus>[] = [
  { value: 'active', label: 'Make active' },
  { value: 'paused', label: 'Pause' },
  { value: 'declined', label: 'Decline', isFinal: true },
  { value: 'ended', label: 'End it', isFinal: true },
];

/** People and companies who bring buyers. */
@Service()
export class PartnersStore {
  private readonly partnersLoader = inject(PartnerLoader);
  private readonly repository = inject(PartnerRepository);
  private readonly version = signal(0);

  /** Partners, a page at a time. Loads again when something changed here, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Partner> | undefined> {
    const found = this.partnersLoader.list(request);
    return reloadOn(found, this.version);
  }

  one(id: () => string | undefined): ResourceRef<Partner | undefined> {
    return this.partnersLoader.one(id);
  }

  /** How many there are, such as `count({ status: 'applied' })`. */
  count(
    filters: Readonly<Record<string, string>> = {},
  ): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  /** What can be done with this one now. */
  steps(partner: Partner): readonly NextStep<PartnerStatus>[] {
    const next = nextPartnerStatuses(partner);
    return STEPS.filter(({ value }) => next.includes(value));
  }

  async move(partner: Partner, status: PartnerStatus): Promise<Partner> {
    const moved = await this.repository.change(partner.id, { status });
    this.refresh();
    return moved;
  }

  async add(draft: PartnerDraft): Promise<Partner> {
    const partner = await this.repository.create(draft);
    this.refresh();
    return partner;
  }

  async change(id: string, changes: Partial<PartnerDraft>): Promise<Partner> {
    const partner = await this.repository.change(id, changes);
    this.refresh();
    return partner;
  }

  async remove(ids: Iterable<string>): Promise<void> {
    await Promise.all([...ids].map((id) => this.repository.remove(id)));
    this.refresh();
  }

  /** Lists that are open load again. */
  refresh(): void {
    this.version.update((version) => version + 1);
  }
}
