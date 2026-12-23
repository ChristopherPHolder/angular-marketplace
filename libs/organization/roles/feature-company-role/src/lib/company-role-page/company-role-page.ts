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
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Role, roleTitle } from '@marketplace/entities/role/model';
import {
  RoleHighlight,
  RoleInspector,
  RoleLabel,
  RoleTile,
  RoleTitlePipe,
} from '@marketplace/entities/role/ui';
import { RolesStore } from '@marketplace/organization/roles/data-access';
import { CompanyRolePageFacts } from '../company-role-page-facts/company-role-page-facts';
import { CompanyRolePageStory } from '../company-role-page-story/company-role-page-story';

/** What it allows and who holds it. */
@Component({
  selector: 'organization-company-role-page',
  imports: [
    ActionsMenu,
    Alert,
    Arrangement,
    CompanyRolePageFacts,
    CompanyRolePageStory,
    Each,
    LoadFailure,
    LoadingState,
    PageLayout,
    RecordHeading,
    RoleHighlight,
    RoleInspector,
    RoleLabel,
    RoleTile,
    RoleTitlePipe,
    Slot,
    TextPipe,
  ],
  templateUrl: './company-role-page.html',
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
  `,
})
export class CompanyRolePage {
  private readonly store = inject(RolesStore);

  protected readonly saving = new Attempt();

  protected readonly id = injectRouteId();
  protected readonly role = this.store.one(this.id);
  private readonly around = this.store.list(() => ({ pageSize: 5 }));
  protected readonly others = computed(() =>
    this.around.hasValue()
      ? this.around.value().items.filter(({ id }) => id !== this.id())
      : [],
  );

  constructor() {
    describePage(() => {
      const role = this.role.hasValue() ? this.role.value() : undefined;
      return {
        title: role ? roleTitle(role) : 'Company role',
        description: role?.description,
        isPrivate: true,
      };
    });
  }

  protected async save(changes: Partial<Role>): Promise<void> {
    const role = this.role.value();
    if (!role) return;
    await this.saving.run(async () =>
      this.role.set(await this.store.change(role.id, changes)),
    );
  }
}
