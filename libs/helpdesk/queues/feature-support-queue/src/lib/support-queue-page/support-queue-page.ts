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
import { QueuesStore } from '@marketplace/helpdesk/queues/data-access';
import { SupportQueuePageFacts } from '../support-queue-page-facts/support-queue-page-facts';
import { SupportQueuePageStory } from '../support-queue-page-story/support-queue-page-story';

/** Who works on it, and what lands there. */
@Component({
  selector: 'helpdesk-support-queue-page',
  imports: [
    ActionsMenu,
    Alert,
    Arrangement,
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
    SupportQueuePageFacts,
    SupportQueuePageStory,
    TextPipe,
  ],
  templateUrl: './support-queue-page.html',
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
  `,
})
export class SupportQueuePage {
  private readonly store = inject(QueuesStore);
  private readonly permissions = inject(Permissions);
  protected readonly canEdit = computed(() =>
    this.permissions.can('helpdesk.queues.manage'),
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

  constructor() {
    describePage(() => {
      const role = this.role.hasValue() ? this.role.value() : undefined;
      return {
        title: role ? roleTitle(role) : 'Support queue',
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
