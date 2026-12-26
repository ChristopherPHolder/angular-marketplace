import { Effect } from 'effect';
import type {
  CompanySource,
  NewCompany,
} from '@marketplace/core/authentication/contract';
import { rightNow } from '@marketplace/sources/demo/connection';
import type { WorldSeller } from '@marketplace/sources/made-up/world';
import { DemoPerson, demoPerson } from './demo-people';
import { DemoTeamOptions, DemoTeams, OWNER } from './demo-teams';

interface DemoCompaniesOptions extends DemoTeamOptions {
  readonly sellers: readonly WorldSeller[];
  /** Anybody who can sign in, also somebody who opened an account just now. */
  readonly byId: (personId: string) => DemoPerson | undefined;
  /** Since when the first teams work there. */
  readonly firstDay: string;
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

  list(personId: string) {
    return Effect.sync(() => {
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
    });
  }

  actFor(personId: string, companyId: string | undefined) {
    return Effect.map(rightNow, (now) => this.workAt(personId, companyId, now));
  }

  open({ id, name, ownerId }: NewCompany) {
    return Effect.map(rightNow, (now) => {
      const owner = this.options.byId(ownerId);
      if (!owner || this.teams.has(id)) return;
      this.teams.add(id, name, [ownerOf(owner, now)], now);
    });
  }

  /** Whoever runs a shop works there when they sign in, and not for nobody. */
  atWork(person: DemoPerson): Effect.Effect<DemoPerson> {
    return Effect.map(rightNow, (now) => {
      if (person.organization) return person;
      const own = this.teams.of(person).find(({ role }) => role.isOwner);
      return (own && this.workAt(person.id, own.team.id, now)) ?? person;
    });
  }

  private workAt(
    personId: string,
    companyId: string | undefined,
    now: string,
  ): DemoPerson | undefined {
    const person = this.options.byId(personId);
    if (!person) return undefined;
    const { id, name, email, role, isShared } = person;
    const same = { id, name, email, role, ...(isShared && { isShared }) };
    if (!companyId) return { ...same, permissions: [] };
    if (isStaff(person)) return companyId === 'staff' ? person : undefined;
    const work = this.teams.of(person).find((one) => one.team.id === companyId);
    if (!work) return undefined;
    this.teams.join(companyId, work.member.id, now);
    return {
      ...same,
      organization: work.team.name,
      sellerId: companyId,
      permissions: work.role.permissions,
    };
  }

  private addFirstTeams(): void {
    const { sellers, byId, firstDay: joinedAt } = this.options;
    const milo = demoPerson(SELLER);
    if (!milo?.sellerId) return;
    const team = [
      ownerOf(milo, joinedAt),
      ...COLLEAGUES.flatMap(([id, roleId, isHere]) => {
        const { name = '', email = '' } = byId(id) ?? {};
        return name
          ? [{ personId: id, name, email, roleId, ...(isHere && { joinedAt }) }]
          : [];
      }),
    ];
    this.teams.add(milo.sellerId, milo.organization ?? '', team, joinedAt);
    const other = sellers.find(
      ({ id, kind }) => id !== milo.sellerId && kind === 'professional',
    );
    if (!other) return;
    const owner = byId(other.userId);
    const helpers = [
      ...(owner ? [ownerOf(owner, joinedAt)] : []),
      {
        personId: milo.id,
        name: milo.name,
        email: milo.email,
        roleId: 'looks',
        joinedAt,
      },
    ];
    this.teams.add(other.id, other.name, helpers, joinedAt);
  }
}

const ownerOf = ({ id, name, email }: DemoPerson, joinedAt: string) => ({
  personId: id,
  name,
  email,
  roleId: OWNER,
  joinedAt,
});

const isStaff = ({ role }: DemoPerson) => role === 'staff';
