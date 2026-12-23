import { Component, computed, inject } from '@angular/core';
import { ActionsMenu } from '@marketplace/core/actions/ui';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import {
  Arrangement,
  Each,
  PageLayout,
  RecordHeading,
  Slot,
} from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectRouteId } from '@marketplace/core/navigation/data-access';
import { Permissions } from '@marketplace/core/permissions/util';
import { NextSteps } from '@marketplace/core/processes/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Role, RoleStatus, roleTitle } from '@marketplace/entities/role/model';
import {
  RoleHighlight,
  RoleInspector,
  RoleLabel,
  RoleTile,
  RoleTitlePipe,
} from '@marketplace/entities/role/ui';
import { RoleCatalogStore } from '@marketplace/identity/role-catalog/data-access';
import { PlatformRolePageFacts } from '../platform-role-page-facts/platform-role-page-facts';
import { PlatformRolePageStory } from '../platform-role-page-story/platform-role-page-story';

/** The permissions of one role. */
@Component({
  selector: 'identity-platform-role-page',
  imports: [
    ActionsMenu,
    Alert,
    Arrangement,
    Each,
    LoadFailure,
    LoadingState,
    NextSteps,
    PageLayout,
    PlatformRolePageFacts,
    PlatformRolePageStory,
    RecordHeading,
    RoleHighlight,
    RoleInspector,
    RoleLabel,
    RoleTile,
    RoleTitlePipe,
    Slot,
    TextPipe,
  ],
  templateUrl: './platform-role-page.html',
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
  `,
})
export class PlatformRolePage {
  private readonly store = inject(RoleCatalogStore);
  private readonly permissions = inject(Permissions);
  protected readonly canEdit = computed(() =>
    this.permissions.can('identity.role-catalog.manage'),
  );
  protected readonly saving = new Attempt();

  protected readonly id = injectRouteId();
  protected readonly role = this.store.one(this.id);
  private readonly around = this.store.list(() => ({ pageSize: 5 }));
  protected readonly others = computed(() =>
    this.around.hasValue()
      ? this.around.value().items.filter(({ id }) => id !== this.id())
      : [],
  );

  protected readonly steps = computed(() =>
    this.role.hasValue() && this.permissions.can('identity.role-catalog.manage')
      ? this.store.steps(this.role.value())
      : [],
  );
  protected readonly moving = new Attempt();

  constructor() {
    describePage(() => {
      const role = this.role.hasValue() ? this.role.value() : undefined;
      return {
        title: role ? roleTitle(role) : 'Platform role',
        description: role?.description,
        isPrivate: true,
      };
    });
  }

  protected async move(status: RoleStatus): Promise<void> {
    const role = this.role.value();
    if (!role) return;
    await this.moving.run(async () =>
      this.role.set(await this.store.move(role, status)),
    );
  }
  protected async save(changes: Partial<Role>): Promise<void> {
    const role = this.role.value();
    if (!role) return;
    await this.saving.run(async () =>
      this.role.set(await this.store.change(role.id, changes)),
    );
  }
}
