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
import { CertificateLoader } from '@marketplace/entities/certificate/data-access';
import { Certificate } from '@marketplace/entities/certificate/model';
import {
  SupplierLoader,
  SupplierRepository,
} from '@marketplace/entities/supplier/data-access';
import {
  Supplier,
  SupplierDraft,
  SupplierStatus,
  nextSupplierStatuses,
} from '@marketplace/entities/supplier/model';

/** What can be done here. Others may do more elsewhere. */
const STEPS: readonly NextStep<SupplierStatus>[] = [
  { value: 'approved', label: 'Approve' },
  { value: 'paused', label: 'Pause' },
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

/** Checking suppliers before money goes to them. */
@Service()
export class QualificationStore {
  private readonly suppliersLoader = inject(SupplierLoader);
  private readonly certificatesLoader = inject(CertificateLoader);
  private readonly repository = inject(SupplierRepository);
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);
  private readonly version = signal(0);

  /** Suppliers, a page at a time. Loads again when something changed here, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Supplier> | undefined> {
    const found = this.suppliersLoader.list(request);
    return reloadOn(found, this.version);
  }

  one(id: () => string | undefined): ResourceRef<Supplier | undefined> {
    return this.suppliersLoader.one(id);
  }

  /** How many there are, such as `count({ status: 'proposed' })`. */
  count(
    filters: Readonly<Record<string, string>> = {},
  ): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  /** What can be done with this one now. */
  steps(supplier: Supplier): readonly NextStep<SupplierStatus>[] {
    const next = nextSupplierStatuses(supplier);
    return STEPS.filter(({ value }) => next.includes(value));
  }

  async move(supplier: Supplier, status: SupplierStatus): Promise<Supplier> {
    const moved = await this.repository.change(supplier.id, { status });
    this.refresh();
    return moved;
  }

  async add(draft: SupplierDraft): Promise<Supplier> {
    const supplier = await this.repository.create(draft);
    this.refresh();
    return supplier;
  }

  async change(id: string, changes: Partial<SupplierDraft>): Promise<Supplier> {
    const supplier = await this.repository.change(id, changes);
    this.refresh();
    return supplier;
  }

  async remove(ids: Iterable<string>): Promise<void> {
    await Promise.all([...ids].map((id) => this.repository.remove(id)));
    this.refresh();
  }

  /** Lists that are open load again. */
  refresh(): void {
    this.version.update((version) => version + 1);
  }

  certificates(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Certificate> | undefined> {
    return this.certificatesLoader.list(request);
  }

  certificate(
    id: () => string | undefined,
  ): ResourceRef<Certificate | undefined> {
    return this.certificatesLoader.one(id);
  }

  /**
   * Sends what somebody filled in.
   *
   * @param what the form, such as `send-a-qualification-questionnaire`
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
        kind: `sourcing/qualification/${what}`,
        about,
        answers,
      },
    );
    this.refresh();
    return sent;
  }
}
