import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { ApiError, ListRequest, Page } from '@marketplace/core/api/util';
import { CertificateRepository } from '@marketplace/entities/certificate/data-access';
import {
  Certificate,
  CertificateDraft,
  canCertificateBecome,
  selectCertificates,
} from '@marketplace/entities/certificate/model';
import { certificateMother } from './certificate.mother';

/**
 * Keeps certificates in memory and really lists, finds and changes them.
 * Tell it what there is with `setCertificates()`.
 */
@Service({ autoProvided: false })
export class CertificateRepositoryFake
  implements Pick<CertificateRepository, keyof CertificateRepository>
{
  private items: readonly Certificate[] = [];
  private problem: ApiError | undefined;
  private created = 0;

  setCertificates(items: readonly Certificate[]): void {
    this.items = items;
  }

  /** Everything it knows, to see what a test changed. */
  getCertificates(): readonly Certificate[] {
    return this.items;
  }

  /** From now on every call is refused, until called without a status. */
  refuse(status?: number, message = 'Refused on purpose'): void {
    this.problem =
      status === undefined ? undefined : new ApiError(status, message);
  }

  async list(request?: ListRequest): Promise<Page<Certificate>> {
    this.check();
    return selectCertificates(this.items, request);
  }

  async find(ids: readonly string[]): Promise<readonly Certificate[]> {
    this.check();
    return ids
      .map((id) => this.items.find((one) => one.id === id))
      .filter((one) => one !== undefined);
  }

  async get(id: string): Promise<Certificate> {
    this.check();
    const found = this.items.find((one) => one.id === id);
    if (!found) throw new ApiError(404, `There is no certificate ${id}`);
    return found;
  }

  /** What only the backend knows comes from the mother. */
  async create(draft: CertificateDraft): Promise<Certificate> {
    this.check();
    const id = `demo:new-${++this.created}`;
    const created = certificateMother.build({
      status: 'pending',
      ...draft,
      id,
    });
    this.items = [created, ...this.items];
    return created;
  }

  async change(
    id: string,
    changes: Partial<CertificateDraft>,
  ): Promise<Certificate> {
    const before = await this.get(id);
    if (changes.status && !canCertificateBecome(before, changes.status)) {
      throw new ApiError(
        409,
        `${before.status} can't become ${changes.status}`,
      );
    }
    const after = { ...before, ...changes };
    this.items = this.items.map((one) => (one.id === id ? after : one));
    return after;
  }

  async remove(id: string): Promise<void> {
    await this.get(id);
    this.items = this.items.filter((one) => one.id !== id);
  }

  private check(): void {
    if (this.problem) throw this.problem;
  }
}

export function provideCertificateRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    CertificateRepositoryFake,
    { provide: CertificateRepository, useExisting: CertificateRepositoryFake },
  ]);
}
