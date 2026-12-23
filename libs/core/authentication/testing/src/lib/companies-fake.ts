import { Service } from '@angular/core';
import { Companies } from '@marketplace/core/authentication/data-access';
import { Company } from '@marketplace/core/authentication/util';

/** Somebody who works for two companies, and acts for the first. */
@Service({ autoProvided: false })
export class CompaniesFake implements Pick<Companies, keyof Companies> {
  private all: readonly Company[] = [
    { id: 'demo:1', name: 'Harbour Supply', role: 'Owner', isCurrent: true },
    { id: 'demo:2', name: 'North Quay', role: 'Only looks', isCurrent: false },
  ];

  setCompanies(companies: readonly Company[]): void {
    this.all = companies;
  }

  /** Who somebody acts for now. Nobody when it is for themselves. */
  getCurrent(): Company | undefined {
    return this.all.find(({ isCurrent }) => isCurrent);
  }

  async list(): Promise<readonly Company[]> {
    return this.all;
  }

  async actFor(id: string | undefined): Promise<void> {
    this.all = this.all.map((one) => ({ ...one, isCurrent: one.id === id }));
  }
}
