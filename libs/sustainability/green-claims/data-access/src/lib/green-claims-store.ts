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
  CertificateLoader,
  CertificateRepository,
} from '@marketplace/entities/certificate/data-access';
import {
  Certificate,
  CertificateDraft,
  CertificateStatus,
  nextCertificateStatuses,
} from '@marketplace/entities/certificate/model';
import { ListingLoader } from '@marketplace/entities/listing/data-access';
import { Listing } from '@marketplace/entities/listing/model';

/** What can be done here. Others may do more elsewhere. */
const STEPS: readonly NextStep<CertificateStatus>[] = [
  { value: 'valid', label: 'Accept as valid' },
  { value: 'rejected', label: 'Reject', isFinal: true },
  { value: 'expired', label: 'Mark as expired' },
  { value: 'revoked', label: 'Revoke' },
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

/** Saying only what we can prove. */
@Service()
export class GreenClaimsStore {
  private readonly certificatesLoader = inject(CertificateLoader);
  private readonly listingsLoader = inject(ListingLoader);
  private readonly repository = inject(CertificateRepository);
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);
  private readonly version = signal(0);

  /** Certificates, a page at a time. Loads again when something changed here, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Certificate> | undefined> {
    const found = this.certificatesLoader.list(request);
    return reloadOn(found, this.version);
  }

  one(id: () => string | undefined): ResourceRef<Certificate | undefined> {
    return this.certificatesLoader.one(id);
  }

  /** How many there are, such as `count({ status: 'pending' })`. */
  count(
    filters: Readonly<Record<string, string>> = {},
  ): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  /** What can be done with this one now. */
  steps(certificate: Certificate): readonly NextStep<CertificateStatus>[] {
    const next = nextCertificateStatuses(certificate);
    return STEPS.filter(({ value }) => next.includes(value));
  }

  async move(
    certificate: Certificate,
    status: CertificateStatus,
  ): Promise<Certificate> {
    const moved = await this.repository.change(certificate.id, { status });
    this.refresh();
    return moved;
  }

  async add(draft: CertificateDraft): Promise<Certificate> {
    const certificate = await this.repository.create(draft);
    this.refresh();
    return certificate;
  }

  async change(
    id: string,
    changes: Partial<CertificateDraft>,
  ): Promise<Certificate> {
    const certificate = await this.repository.change(id, changes);
    this.refresh();
    return certificate;
  }

  async remove(ids: Iterable<string>): Promise<void> {
    await Promise.all([...ids].map((id) => this.repository.remove(id)));
    this.refresh();
  }

  /** Lists that are open load again. */
  refresh(): void {
    this.version.update((version) => version + 1);
  }

  listings(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Listing> | undefined> {
    return this.listingsLoader.list(request);
  }

  listing(id: () => string | undefined): ResourceRef<Listing | undefined> {
    return this.listingsLoader.one(id);
  }

  /**
   * Sends what somebody filled in.
   *
   * @param what the form, such as `substantiate-a-claim`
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
        kind: `sustainability/green-claims/${what}`,
        about,
        answers,
      },
    );
    this.refresh();
    return sent;
  }
}
