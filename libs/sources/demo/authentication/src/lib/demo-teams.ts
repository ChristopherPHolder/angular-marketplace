import { Effect } from 'effect';
import type {
  SavedRole,
  TeamSource,
} from '@marketplace/core/authentication/contract';
import { rightNow } from '@marketplace/sources/demo/connection';
import type { Records } from '@marketplace/toolkit/storage';
import type {
  CompanyInvitation,
  CompanyMember,
  CompanyRole,
  CompanyTeam,
} from '@marketplace/core/session/util';
import type { DemoPerson } from './demo-people';

/** What a team starts with, and whom to look people up with. */
export interface DemoTeamOptions {
  /** Everything a company can do. */
  readonly permissions: readonly string[];
  readonly byEmail: (email: string) => Pick<DemoPerson, 'id'> | undefined;
  readonly saved?: Records<DemoTeam>;
}

export interface DemoTeam extends CompanyTeam {
  readonly id: string;
  readonly name: string;
}

type Newcomer = Omit<CompanyMember, 'id' | 'invitedAt'>;

/** Who works for the companies of the demo. */
export class DemoTeams implements TeamSource {
  private readonly all = new Map<string, DemoTeam>();
  private last = 0;

  constructor(private readonly options: DemoTeamOptions) {
    for (const [id, team] of options.saved?.entries() ?? []) {
      this.all.set(id, team);
      for (const one of [...team.members, ...team.roles]) {
        const number = Number(one.id.replace('team:', '')) || 0;
        this.last = Math.max(this.last, number);
      }
    }
  }

  /** One that was kept from before stays as it is. */
  add(
    id: string,
    name: string,
    members: readonly Newcomer[],
    invitedAt: string,
  ): void {
    if (this.options.saved?.get(id)) return;
    this.keep({
      id,
      name,
      roles: firstRoles(this.options.permissions),
      members: members.map((one) => ({
        ...one,
        id: this.nextId(),
        invitedAt,
      })),
    });
  }

  private keep(team: DemoTeam): void {
    this.all.set(team.id, team);
    this.options.saved?.set(team.id, team);
  }

  has(companyId: string): boolean {
    return this.all.has(companyId);
  }

  /** The companies somebody works for, or was asked to. */
  of({ id, email }: Pick<DemoPerson, 'id' | 'email'>): readonly {
    readonly team: DemoTeam;
    readonly member: CompanyMember;
    readonly role: CompanyRole;
  }[] {
    return [...this.all.values()].flatMap((team) => {
      const member = team.members.find(
        (one) => one.personId === id || one.email === email,
      );
      const role = team.roles.find((one) => one.id === member?.roleId);
      return member && role ? [{ team, member, role }] : [];
    });
  }

  /** They came: from now on it isn't an invitation any more. */
  join(companyId: string, memberId: string, now: string): void {
    this.changeMember(companyId, memberId, ({ joinedAt = now }) => ({
      joinedAt,
    }));
  }

  find(companyId: string): Effect.Effect<CompanyTeam | undefined> {
    return Effect.sync(() => {
      const team = this.all.get(companyId);
      return team && { members: team.members, roles: team.roles };
    });
  }

  invite(
    companyId: string,
    { name, email, roleId }: CompanyInvitation,
  ): Effect.Effect<CompanyMember> {
    return Effect.map(rightNow, (invitedAt) => {
      const address = email.trim().toLowerCase();
      const member: CompanyMember = {
        id: this.nextId(),
        personId: this.options.byEmail(address)?.id,
        name,
        email: address,
        roleId,
        invitedAt,
      };
      this.change(companyId, ({ members }) => ({
        members: [...members, member],
      }));
      return member;
    });
  }

  giveRole(companyId: string, memberId: string, roleId: string) {
    return Effect.sync(() =>
      this.changeMember(companyId, memberId, () => ({ roleId })),
    );
  }

  remove(companyId: string, memberId: string) {
    return Effect.sync(() =>
      this.change(companyId, ({ members }) => ({
        members: members.filter(({ id }) => id !== memberId),
      })),
    );
  }

  saveRole(companyId: string, saved: SavedRole): Effect.Effect<CompanyRole> {
    return Effect.sync(() => {
      const { id = this.nextId(), name, permissions } = saved;
      const role: CompanyRole = { id, name, permissions, isOwner: false };
      this.change(companyId, ({ roles }) => ({
        roles: roles.some((one) => one.id === id)
          ? roles.map((one) => (one.id === id ? role : one))
          : [...roles, role],
      }));
      return role;
    });
  }

  removeRole(companyId: string, roleId: string) {
    return Effect.sync(() =>
      this.change(companyId, ({ roles }) => ({
        roles: roles.filter(({ id }) => id !== roleId),
      })),
    );
  }

  private changeMember(
    companyId: string,
    memberId: string,
    changes: (member: CompanyMember) => Partial<CompanyMember>,
  ): void {
    this.change(companyId, ({ members }) => ({
      members: members.map((one) =>
        one.id === memberId ? { ...one, ...changes(one) } : one,
      ),
    }));
  }

  private change(
    companyId: string,
    changes: (team: DemoTeam) => Partial<DemoTeam>,
  ): void {
    const team = this.all.get(companyId);
    if (team) this.keep({ ...team, ...changes(team) });
  }

  private nextId(): string {
    this.last++;
    return `team:${this.last}`;
  }
}

export const OWNER = 'owner';

/** What most shops need. Each can change all but the first, and add more. */
function firstRoles(permissions: readonly string[]): readonly CompanyRole[] {
  const some = (mayDo: (area: string, part: string, to: string) => boolean) =>
    permissions.filter((permission) => {
      const [area, part, to] = permission.split('.');
      return mayDo(area, part, to);
    });
  return [
    { id: OWNER, name: 'Owner', permissions, isOwner: true },
    {
      id: 'sales',
      name: 'Sales',
      permissions: some(
        (area, part, to) =>
          (area === 'selling' && !['team', 'plans'].includes(part)) ||
          (area === 'insights' && to === 'view'),
      ),
      isOwner: false,
    },
    {
      id: 'bookkeeping',
      name: 'Bookkeeping',
      permissions: some(
        (area, part, to) =>
          area === 'earnings' ||
          (to === 'view' && (area === 'insights' || part === 'sales')),
      ),
      isOwner: false,
    },
    {
      id: 'looks',
      name: 'Only looks',
      permissions: some((_area, _part, to) => to === 'view'),
      isOwner: false,
    },
  ];
}
