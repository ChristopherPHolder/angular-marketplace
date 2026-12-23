import { ResourceRef, Service, resource, signal } from '@angular/core';
import { ApiError, reloadOn } from '@marketplace/core/api/util';
import {
  CompanyInvitation,
  CompanyMember,
  CompanyRole,
  CompanyTeam,
} from '@marketplace/core/session/util';
import { TeamStore } from '@marketplace/selling/team/data-access';

/** Everything a shop can do in these tests. */
export const TEAM_PERMISSIONS = [
  'selling.editor.view',
  'selling.editor.manage',
  'selling.sales.view',
  'selling.sales.manage',
  'selling.team.view',
  'selling.team.manage',
  'earnings.payouts.view',
  'earnings.payouts.manage',
];

/** The owner signs in as `demo:1`. One helps with orders, one hasn't come yet. */
const TEAM: CompanyTeam = {
  members: [
    {
      id: 'team:1',
      personId: 'demo:1',
      name: 'Ada Buyer',
      email: 'ada@mail.invalid',
      roleId: 'owner',
      invitedAt: '2024-05-02T08:00:00.000Z',
      joinedAt: '2024-05-02T08:00:00.000Z',
    },
    {
      id: 'team:2',
      personId: 'demo:31',
      name: 'Bo Lindqvist',
      email: 'bo@mail.invalid',
      roleId: 'sales',
      invitedAt: '2025-09-01T08:00:00.000Z',
      joinedAt: '2025-09-02T08:00:00.000Z',
    },
    {
      id: 'team:3',
      name: 'Cleo Marsh',
      email: 'cleo@mail.invalid',
      roleId: 'sales',
      invitedAt: '2026-03-01T08:00:00.000Z',
    },
  ],
  roles: [
    {
      id: 'owner',
      name: 'Owner',
      permissions: TEAM_PERMISSIONS,
      isOwner: true,
    },
    {
      id: 'sales',
      name: 'Sales',
      permissions: [
        'selling.editor.view',
        'selling.sales.view',
        'selling.sales.manage',
      ],
      isOwner: false,
    },
    {
      id: 'books',
      name: 'Bookkeeping',
      permissions: ['earnings.payouts.view'],
      isOwner: false,
    },
  ],
};

/** A team that lives in memory. */
@Service({ autoProvided: false })
export class TeamStoreFake implements Pick<TeamStore, keyof TeamStore> {
  private readonly now = signal(TEAM);
  private readonly refusal = signal<number | undefined>(undefined);
  private last = 0;

  getTeam(): CompanyTeam {
    return this.now();
  }

  setTeam(team: Partial<CompanyTeam>): void {
    this.now.update((before) => ({ ...before, ...team }));
  }

  /** Fails from now on with this status, until it gets `undefined`. */
  refuse(status: number | undefined): void {
    this.refusal.set(status);
  }

  team(): ResourceRef<CompanyTeam | undefined> {
    const found = resource({
      loader: async () => {
        this.check();
        return this.now();
      },
    });
    return reloadOn(found, this.now);
  }

  async invite(invitation: CompanyInvitation): Promise<CompanyMember> {
    this.check();
    const member = {
      ...invitation,
      id: this.nextId(),
      invitedAt: '2026-03-09T12:00:00.000Z',
    };
    this.setTeam({ members: [...this.now().members, member] });
    return member;
  }

  async giveRole(memberId: string, roleId: string): Promise<CompanyMember> {
    this.check();
    const members = this.now().members.map((one) =>
      one.id === memberId ? { ...one, roleId } : one,
    );
    this.setTeam({ members });
    return members.filter(({ id }) => id === memberId)[0];
  }

  async remove(memberId: string): Promise<void> {
    this.check();
    this.setTeam({
      members: this.now().members.filter(({ id }) => id !== memberId),
    });
  }

  async saveRole(
    id = this.nextId(),
    { name, permissions }: Pick<CompanyRole, 'name' | 'permissions'>,
  ): Promise<CompanyRole> {
    this.check();
    const role = { id, name, permissions, isOwner: false };
    const { roles } = this.now();
    this.setTeam({
      roles: roles.some((one) => one.id === id)
        ? roles.map((one) => (one.id === id ? role : one))
        : [...roles, role],
    });
    return role;
  }

  async removeRole(id: string): Promise<void> {
    this.check();
    this.setTeam({ roles: this.now().roles.filter((one) => one.id !== id) });
  }

  private nextId(): string {
    this.last++;
    return `new:${this.last}`;
  }

  private check(): void {
    const status = this.refusal();
    if (status) throw new ApiError(status, 'Refused on purpose');
  }
}
