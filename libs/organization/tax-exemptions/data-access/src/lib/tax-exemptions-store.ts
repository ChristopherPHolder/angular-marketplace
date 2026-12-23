import {
  ResourceRef,
  Service,
  Signal,
  computed,
  inject,
  signal,
} from '@angular/core';
import { ListRequest, Page, reloadOn } from '@marketplace/core/api/util';
import {
  CertificateLoader,
  CertificateRepository,
} from '@marketplace/entities/certificate/data-access';
import {
  Certificate,
  CertificateDraft,
} from '@marketplace/entities/certificate/model';
import { CompanyLoader } from '@marketplace/entities/company/data-access';
import { Company } from '@marketplace/entities/company/model';

/** Proof that some purchases carry no tax. */
@Service()
export class TaxExemptionsStore {
  private readonly certificatesLoader = inject(CertificateLoader);
  private readonly companiesLoader = inject(CompanyLoader);
  private readonly repository = inject(CertificateRepository);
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

  companies(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Company> | undefined> {
    return this.companiesLoader.list(request);
  }

  company(id: () => string | undefined): ResourceRef<Company | undefined> {
    return this.companiesLoader.one(id);
  }
}
