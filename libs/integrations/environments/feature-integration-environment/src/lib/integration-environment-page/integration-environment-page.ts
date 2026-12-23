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
import {
  Release,
  ReleaseStatus,
  releaseTitle,
} from '@marketplace/entities/release/model';
import {
  ReleaseCard,
  ReleaseHighlight,
  ReleaseInspector,
  ReleaseLabel,
  ReleaseTitlePipe,
} from '@marketplace/entities/release/ui';
import { EnvironmentsStore } from '@marketplace/integrations/environments/data-access';
import { IntegrationEnvironmentPageFacts } from '../integration-environment-page-facts/integration-environment-page-facts';
import { IntegrationEnvironmentPageStory } from '../integration-environment-page-story/integration-environment-page-story';

/** What one release changes and who approved it. */
@Component({
  selector: 'integrations-integration-environment-page',
  imports: [
    ActionsMenu,
    Alert,
    Arrangement,
    Each,
    IntegrationEnvironmentPageFacts,
    IntegrationEnvironmentPageStory,
    LoadFailure,
    LoadingState,
    NextSteps,
    PageLayout,
    RecordHeading,
    ReleaseCard,
    ReleaseHighlight,
    ReleaseInspector,
    ReleaseLabel,
    ReleaseTitlePipe,
    Slot,
    TextPipe,
  ],
  templateUrl: './integration-environment-page.html',
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
  `,
})
export class IntegrationEnvironmentPage {
  private readonly store = inject(EnvironmentsStore);
  private readonly permissions = inject(Permissions);
  protected readonly canEdit = computed(() =>
    this.permissions.can('integrations.environments.manage'),
  );
  protected readonly saving = new Attempt();

  protected readonly id = injectRouteId();
  protected readonly release = this.store.one(this.id);
  private readonly around = this.store.list(() => ({ pageSize: 5 }));
  protected readonly others = computed(() =>
    this.around.hasValue()
      ? this.around.value().items.filter(({ id }) => id !== this.id())
      : [],
  );

  protected readonly steps = computed(() =>
    this.release.hasValue() &&
    this.permissions.can('integrations.environments.manage')
      ? this.store.steps(this.release.value())
      : [],
  );
  protected readonly moving = new Attempt();

  constructor() {
    describePage(() => {
      const release = this.release.hasValue()
        ? this.release.value()
        : undefined;
      return {
        title: release ? releaseTitle(release) : 'Integration environment',
        description: release?.notes,
        isPrivate: true,
      };
    });
  }

  protected async move(status: ReleaseStatus): Promise<void> {
    const release = this.release.value();
    if (!release) return;
    await this.moving.run(async () =>
      this.release.set(await this.store.move(release, status)),
    );
  }
  protected async save(changes: Partial<Release>): Promise<void> {
    const release = this.release.value();
    if (!release) return;
    await this.saving.run(async () =>
      this.release.set(await this.store.change(release.id, changes)),
    );
  }
}
