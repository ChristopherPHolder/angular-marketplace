import type { CompanySource } from '@marketplace/core/authentication/contract';
import type { WorldSeller } from '@marketplace/sources/made-up/world';
import { DemoPerson, demoPerson } from './demo-people';

type Employment = Pick<
  DemoPerson,
  'organization' | 'sellerId' | 'permissions'
> & { readonly id: string; readonly role: string };

/**
 * Who works where. The seller of the demo runs one shop and helps in another,
 * where they may look at everything and change nothing.
 */
export class DemoCompanies implements CompanySource {
  constructor(private readonly sellers: readonly WorldSeller[]) {}

  async list(personId: string) {
    return this.of(personId).map(({ id, role, organization = '' }) => ({
      id,
      role,
      name: organization,
    }));
  }

  async actFor(
    personId: string,
    companyId: string | undefined,
  ): Promise<DemoPerson | undefined> {
    const person = demoPerson(personId);
    if (!person) return undefined;
    const { id, name, email, role } = person;
    const same = { id, name, email, role, isShared: true };
    if (!companyId) return { ...same, permissions: [] };
    const company = this.of(personId).find((one) => one.id === companyId);
    if (!company) return undefined;
    const { organization, sellerId, permissions } = company;
    return { ...same, organization, sellerId, permissions };
  }

  private of(personId: string): readonly Employment[] {
    const person = demoPerson(personId);
    if (!person?.organization) return [];
    const { organization, sellerId, permissions } = person;
    if (!sellerId) {
      return [{ id: 'staff', role: 'Staff', organization, permissions }];
    }
    const other = this.sellers.find(
      ({ id, kind }) => id !== sellerId && kind === 'professional',
    );
    return [
      { id: sellerId, role: 'Owner', organization, sellerId, permissions },
      ...(other
        ? [
            {
              id: other.id,
              role: 'Only looks',
              organization: other.name,
              sellerId: other.id,
              permissions: permissions.filter((one) => one.endsWith('.view')),
            },
          ]
        : []),
    ];
  }
}
