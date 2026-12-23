import { Component, computed, inject, signal } from '@angular/core';
import { CompanyRole } from '@marketplace/core/session/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import {
  PageHeading,
  PageLayout,
  PageSection,
  PageSections,
  Slot,
} from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Permissions } from '@marketplace/core/permissions/util';
import { describePage } from '@marketplace/core/seo/data-access';
import { Session } from '@marketplace/core/session/util';
import { Button } from '@marketplace/design-system/button';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { TeamStore } from '@marketplace/selling/team/data-access';
import { canGive } from '@marketplace/selling/team/util';
import { RoleForm } from '../role-form/role-form';
import { RoleOverview } from '../role-overview/role-overview';

/** What each role may do, side by side, and changing one of them. */
@Component({
  selector: 'selling-team-roles-page',
  imports: [
    Button,
    ErrorMessage,
    LoadingState,
    MarketLink,
    PageHeading,
    PageLayout,
    PageSection,
    PageSections,
    RoleForm,
    RoleOverview,
    Slot,
    TextPipe,
  ],
  templateUrl: './team-roles-page.html',
  styleUrl: './team-roles-page.scss',
})
export class TeamRolesPage {
  private readonly permissions = inject(Permissions);
  private readonly user = inject(Session).user;

  protected readonly team = inject(TeamStore).team();
  private readonly found = computed(() =>
    this.team.hasValue() ? this.team.value() : undefined,
  );
  protected readonly canManage = computed(() =>
    this.permissions.can('selling.team.manage'),
  );
  protected readonly all = computed(
    () => this.found()?.roles.find(({ isOwner }) => isOwner)?.permissions ?? [],
  );
  protected readonly own = computed(() => this.user()?.permissions ?? []);

  /** The one that is open. Without an id it is a new one. */
  protected readonly open = signal<
    (Omit<CompanyRole, 'id'> & { readonly id?: string }) | undefined
  >(undefined);
  protected readonly peopleInIt = computed(() => {
    const id = this.open()?.id;
    return this.found()?.members.filter(({ roleId }) => roleId === id).length;
  });
  /** Those that whoever is here may change: not the one of owners, or their own. */
  protected readonly changeable = computed(() => {
    const { members = [], roles = [] } = this.found() ?? {};
    const own = members.find(({ personId }) => personId === this.user()?.id);
    if (!this.canManage()) return [];
    return roles
      .filter(
        (role) =>
          !role.isOwner && role.id !== own?.roleId && canGive(this.own(), role),
      )
      .map(({ id }) => id);
  });

  constructor() {
    describePage(() => ({ title: 'Team roles', isPrivate: true }));
  }

  protected edit(role: CompanyRole): void {
    this.open.set(role);
  }

  protected begin(): void {
    this.open.set({ name: '', permissions: [], isOwner: false });
  }
}
