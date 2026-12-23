import type {
  CompanySource,
  NewCompany,
} from '@marketplace/core/authentication/contract';
import type { WorldSeller } from '@marketplace/sources/made-up/world';
import { DemoPerson, demoPerson } from './demo-people';
import { DemoTeamOptions, DemoTeams, OWNER } from './demo-teams';

interface DemoCompaniesOptions extends DemoTeamOptions {
  readonly sellers: readonly WorldSeller[];
  /** Anybody who can sign in, also somebody who opened an account just now. */
  readonly byId: (personId: string) => DemoPerson | undefined;
}

/** Runs one shop, and helps in another. */
const SELLER = 'demo:2';
/** They work for the seller of the demo. The last one hasn't come yet. */
const COLLEAGUES = [
  ['demo:31', 'sales', true],
  ['demo:44', 'bookkeeping', true],
  ['demo:52', 'sales', false],
] as const;

/**
 * Who works where. The seller of the demo runs one shop and helps in another,
 * where they may look at everything and change nothing. A shop that the market
 * lets in later belongs to whoever asked for it.
 */
export class DemoCompanies implements CompanySource {
  readonly teams: DemoTeams;

  constructor(private readonly options: DemoCompaniesOptions) {
    this.teams = new DemoTeams(options);
    this.addFirstTeams();
  }

  async list(personId: string) {
    const person = this.options.byId(personId);
    if (!person) return [];
    if (isStaff(person)) {
      const { organization = '' } = person;
      return [{ id: 'staff', role: 'Staff', name: organization }];
    }
    return this.teams.of(person).map(({ team, role }) => ({
      id: team.id,
      role: role.name,
      name: team.name,
    }));
  }

  async actFor(
    personId: string,
    companyId: string | undefined,
  ): Promise<DemoPerson | undefined> {
    const person = this.options.byId(personId);
    if (!person) return undefined;
    const { id, name, email, role, isShared } = person;
    const same = { id, name, email, role, ...(isShared && { isShared }) };
    if (!companyId) return { ...same, permissions: [] };
    if (isStaff(person)) return companyId === 'staff' ? person : undefined;
    const work = this.teams.of(person).find((one) => one.team.id === companyId);
    if (!work) return undefined;
    this.teams.join(companyId, work.member.id);
    return {
      ...same,
      organization: work.team.name,
      sellerId: companyId,
      permissions: work.role.permissions,
    };
  }

  async open({ id, name, ownerId }: NewCompany): Promise<void> {
    const owner = this.options.byId(ownerId);
    if (!owner || (await this.teams.find(id))) return;
    this.teams.add(id, name, [ownerOf(owner, this.options.now())]);
  }

  /** Whoever runs a shop works there when they sign in, and not for nobody. */
  async atWork(person: DemoPerson): Promise<DemoPerson> {
    if (person.organization) return person;
    const own = this.teams.of(person).find(({ role }) => role.isOwner);
    return (own && (await this.actFor(person.id, own.team.id))) ?? person;
  }

  private addFirstTeams(): void {
    const { sellers, byId, now } = this.options;
    const milo = demoPerson(SELLER);
    if (!milo?.sellerId) return;
    const joinedAt = now().toISOString();
    this.teams.add(milo.sellerId, milo.organization ?? '', [
      ownerOf(milo, now()),
      ...COLLEAGUES.flatMap(([id, roleId, isHere]) => {
        const { name = '', email = '' } = byId(id) ?? {};
        return name
          ? [{ personId: id, name, email, roleId, ...(isHere && { joinedAt }) }]
          : [];
      }),
    ]);
    const other = sellers.find(
      ({ id, kind }) => id !== milo.sellerId && kind === 'professional',
    );
    if (!other) return;
    const owner = byId(other.userId);
    this.teams.add(other.id, other.name, [
      ...(owner ? [ownerOf(owner, now())] : []),
      {
        personId: milo.id,
        name: milo.name,
        email: milo.email,
        roleId: 'looks',
        joinedAt,
      },
    ]);
  }
}

const ownerOf = ({ id, name, email }: DemoPerson, since: Date) => ({
  personId: id,
  name,
  email,
  roleId: OWNER,
  joinedAt: since.toISOString(),
});

const isStaff = ({ role }: DemoPerson) => role === 'staff';
