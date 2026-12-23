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
  ShiftLoader,
  ShiftRepository,
} from '@marketplace/entities/shift/data-access';
import {
  Shift,
  ShiftDraft,
  ShiftStatus,
  nextShiftStatuses,
} from '@marketplace/entities/shift/model';
import { UserLoader } from '@marketplace/entities/user/data-access';
import { User } from '@marketplace/entities/user/model';
import { ShiftsStore } from '@marketplace/staff/shifts/data-access';

/** What can be done here. Others may do more elsewhere. */
const STEPS: readonly NextStep<ShiftStatus>[] = [
  { value: 'confirmed', label: 'Confirm' },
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

/** Trading shifts with each other. */
@Service()
export class SwapsStore {
  private readonly shiftsLoader = inject(ShiftLoader);
  private readonly usersLoader = inject(UserLoader);
  private readonly repository = inject(ShiftRepository);
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);
  private readonly shiftsStore = inject(ShiftsStore);
  private readonly version = signal(0);

  /** Shifts, a page at a time. Loads again when something changed here, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Shift> | undefined> {
    const found = this.shiftsLoader.list(request);
    return reloadOn(found, this.version);
  }

  one(id: () => string | undefined): ResourceRef<Shift | undefined> {
    return this.shiftsLoader.one(id);
  }

  /** How many there are, such as `count({ status: 'open' })`. */
  count(
    filters: Readonly<Record<string, string>> = {},
  ): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  /** What can be done with this one now. */
  steps(shift: Shift): readonly NextStep<ShiftStatus>[] {
    const next = nextShiftStatuses(shift);
    return STEPS.filter(({ value }) => next.includes(value));
  }

  async move(shift: Shift, status: ShiftStatus): Promise<Shift> {
    const moved = await this.repository.change(shift.id, { status });
    this.refresh();
    return moved;
  }

  async add(draft: ShiftDraft): Promise<Shift> {
    const shift = await this.repository.create(draft);
    this.refresh();
    return shift;
  }

  async change(id: string, changes: Partial<ShiftDraft>): Promise<Shift> {
    const shift = await this.repository.change(id, changes);
    this.refresh();
    return shift;
  }

  async remove(ids: Iterable<string>): Promise<void> {
    await Promise.all([...ids].map((id) => this.repository.remove(id)));
    this.refresh();
  }

  /** Lists that are open load again, also where this one leaves traces. */
  refresh(): void {
    this.version.update((version) => version + 1);
    this.shiftsStore.refresh();
  }

  users(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<User> | undefined> {
    return this.usersLoader.list(request);
  }

  user(id: () => string | undefined): ResourceRef<User | undefined> {
    return this.usersLoader.one(id);
  }

  /**
   * Sends what somebody filled in.
   *
   * @param what the form, such as `offer-a-shift`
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
        kind: `staff/swaps/${what}`,
        about,
        answers,
      },
    );
    this.refresh();
    return sent;
  }
}
