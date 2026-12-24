import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { Companies } from '@marketplace/core/session/data-access';
import { Company, NewShop } from '@marketplace/core/session/util';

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

  async open(_market: string, { name }: NewShop): Promise<void> {
    const id = `demo:${this.all.length + 1}`;
    const opened = { id, name, role: 'Owner', isCurrent: false };
    this.all = [...this.all, opened];
    await this.actFor(id);
  }

  async actFor(id: string | undefined): Promise<void> {
    this.all = this.all.map((one) => ({ ...one, isCurrent: one.id === id }));
  }
}

export function provideCompaniesFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    CompaniesFake,
    { provide: Companies, useExisting: CompaniesFake },
  ]);
}
