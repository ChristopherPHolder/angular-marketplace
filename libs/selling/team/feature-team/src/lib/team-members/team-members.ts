import { Component, inject, input, signal } from '@angular/core';
import { Attempt } from '@marketplace/core/errors/util';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import {
  CompanyMember,
  CompanyTeam,
} from '@marketplace/core/session/util';
import { Alert } from '@marketplace/design-system/alert';
import { Avatar } from '@marketplace/design-system/avatar';
import { Badge } from '@marketplace/design-system/badge';
import { Button } from '@marketplace/design-system/button';
import { Dialog } from '@marketplace/design-system/dialog';
import { Select } from '@marketplace/design-system/select';
import { TeamStore } from '@marketplace/selling/team/data-access';
import { canGive } from '@marketplace/selling/team/util';

/** Everybody in the shop, with their role. Nobody changes their own. */
@Component({
  selector: 'selling-team-members',
  imports: [Alert, Avatar, Badge, Button, DatePipe, Dialog, Select, TextPipe],
  templateUrl: './team-members.html',
  styleUrl: './team-members.scss',
})
export class TeamMembers {
  private readonly store = inject(TeamStore);

  readonly team = input.required<CompanyTeam>();
  /** What whoever looks at this may do. */
  readonly own = input.required<readonly string[]>();
  readonly personId = input.required<string | undefined>();
  readonly canManage = input.required<boolean>();

  protected readonly leaving = signal<CompanyMember | undefined>(undefined);
  protected readonly work = new Attempt();

  protected roleOf({ roleId }: CompanyMember) {
    return this.team().roles.find(({ id }) => id === roleId);
  }

  protected mayChange(member: CompanyMember): boolean {
    const role = this.roleOf(member);
    return (
      this.canManage() &&
      !this.isSelf(member) &&
      (!role || canGive(this.own(), role))
    );
  }

  /** The one they have, and those that can be given. */
  protected rolesFor({ roleId }: CompanyMember) {
    return this.team().roles.filter(
      (role) => role.id === roleId || canGive(this.own(), role),
    );
  }

  protected isSelf({ personId }: CompanyMember): boolean {
    return Boolean(personId) && personId === this.personId();
  }

  protected giveRole({ id }: CompanyMember, roleId: string): Promise<boolean> {
    return this.work.run(() => this.store.giveRole(id, roleId));
  }

  protected async remove({ id }: CompanyMember): Promise<void> {
    if (await this.work.run(() => this.store.remove(id))) {
      this.leaving.set(undefined);
    }
  }
}
