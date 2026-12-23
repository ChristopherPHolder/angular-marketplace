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
import { AccessToDataStore } from '@marketplace/reporting/access-to-data/data-access';
import { ReportPermissionPageFacts } from '../report-permission-page-facts/report-permission-page-facts';
import { ReportPermissionPageStory } from '../report-permission-page-story/report-permission-page-story';

/** What one role may open. */
@Component({
  selector: 'reporting-report-permission-page',
  imports: [
    ActionsMenu,
    Alert,
    Arrangement,
    Each,
    LoadFailure,
    LoadingState,
    NextSteps,
    PageLayout,
    RecordHeading,
    ReportPermissionPageFacts,
    ReportPermissionPageStory,
    RoleHighlight,
    RoleInspector,
    RoleLabel,
    RoleTile,
    RoleTitlePipe,
    Slot,
    TextPipe,
  ],
  templateUrl: './report-permission-page.html',
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
  `,
})
export class ReportPermissionPage {
  private readonly store = inject(AccessToDataStore);
  private readonly permissions = inject(Permissions);
  protected readonly canEdit = computed(() =>
    this.permissions.can('reporting.access-to-data.manage'),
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
    this.role.hasValue() &&
    this.permissions.can('reporting.access-to-data.manage')
      ? this.store.steps(this.role.value())
      : [],
  );
  protected readonly moving = new Attempt();

  constructor() {
    describePage(() => {
      const role = this.role.hasValue() ? this.role.value() : undefined;
      return {
        title: role ? roleTitle(role) : 'Report permission',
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
