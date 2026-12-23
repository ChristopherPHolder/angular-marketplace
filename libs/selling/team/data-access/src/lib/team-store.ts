import { ResourceRef, Service, inject, resource, signal } from '@angular/core';
import { ApiClient, reloadOn } from '@marketplace/core/api/util';
import {
  CompanyInvitation,
  CompanyMember,
  CompanyRole,
  CompanyTeam,
} from '@marketplace/core/session/util';
import { MarketStore } from '@marketplace/core/configuration/util';

/** Who works in the shop somebody acts for, and what each of them may do. */
@Service()
export class TeamStore {
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);
  private readonly version = signal(0);

  /** Fails with a 405 where the market leaves its accounts to somebody else. */
  team(): ResourceRef<CompanyTeam | undefined> {
    const found = resource({
      id: this.path(),
      loader: () => this.api.get<CompanyTeam>(this.path()),
    });
    return reloadOn(found, this.version);
  }

  invite(invitation: CompanyInvitation): Promise<CompanyMember> {
    return this.done(this.api.post(this.path('members'), invitation));
  }

  giveRole(memberId: string, roleId: string): Promise<CompanyMember> {
    return this.done(this.api.put(this.path('members', memberId), { roleId }));
  }

  remove(memberId: string): Promise<void> {
    return this.done(this.api.delete(this.path('members', memberId)));
  }

  /** @param id nothing for a new one */
  saveRole(
    id: string | undefined,
    { name, permissions }: Pick<CompanyRole, 'name' | 'permissions'>,
  ): Promise<CompanyRole> {
    const role = { name, permissions };
    return this.done(
      id
        ? this.api.put(this.path('roles', id), role)
        : this.api.post(this.path('roles'), role),
    );
  }

  removeRole(id: string): Promise<void> {
    return this.done(this.api.delete(this.path('roles', id)));
  }

  private async done<Answer>(answer: Promise<Answer>): Promise<Answer> {
    const value = await answer;
    this.version.update((version) => version + 1);
    return value;
  }

  private path(...parts: readonly string[]): string {
    const { market } = this.market.configuration();
    return [
      `markets/${market}/areas/selling/team`,
      ...parts.map(encodeURIComponent),
    ].join('/');
  }
}
