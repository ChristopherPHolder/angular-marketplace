import { Component, computed, inject } from '@angular/core';
import { ActionsMenu } from '@marketplace/core/actions/ui';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { PageLayout, RecordHeading, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectRouteId } from '@marketplace/core/navigation/data-access';
import { Permissions } from '@marketplace/core/permissions/util';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ListingCollection } from '@marketplace/entities/listing/ui';
import { Release, releaseTitle } from '@marketplace/entities/release/model';
import {
  ReleaseHighlight,
  ReleaseInspector,
  ReleaseLabel,
  ReleaseTitlePipe,
} from '@marketplace/entities/release/ui';
import { LaunchControlStore } from '@marketplace/merchandising/launch-control/data-access';
import { TimedLaunchPageFacts } from '../timed-launch-page-facts/timed-launch-page-facts';
import { TimedLaunchPageStory } from '../timed-launch-page-story/timed-launch-page-story';

/** The goods, the clock and the checks still open. */
@Component({
  selector: 'merchandising-timed-launch-page',
  imports: [
    ActionsMenu,
    Alert,
    ListingCollection,
    LoadFailure,
    LoadingState,
    PageLayout,
    RecordHeading,
    ReleaseHighlight,
    ReleaseInspector,
    ReleaseLabel,
    ReleaseTitlePipe,
    Slot,
    TextPipe,
    TimedLaunchPageFacts,
    TimedLaunchPageStory,
  ],
  templateUrl: './timed-launch-page.html',
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
  `,
})
export class TimedLaunchPage {
  private readonly store = inject(LaunchControlStore);
  private readonly permissions = inject(Permissions);
  protected readonly canEdit = computed(() =>
    this.permissions.can('merchandising.launch-control.manage'),
  );
  protected readonly saving = new Attempt();

  protected readonly id = injectRouteId();
  protected readonly release = this.store.one(this.id);
  private readonly around = this.store.listings(() => ({ pageSize: 4 }));
  protected readonly others = computed(() =>
    this.around.hasValue() ? this.around.value().items : [],
  );

  constructor() {
    describePage(() => {
      const release = this.release.hasValue()
        ? this.release.value()
        : undefined;
      return {
        title: release ? releaseTitle(release) : 'Timed launch',
        description: release?.notes,
        isPrivate: true,
      };
    });
  }

  protected async save(changes: Partial<Release>): Promise<void> {
    const release = this.release.value();
    if (!release) return;
    await this.saving.run(async () =>
      this.release.set(await this.store.change(release.id, changes)),
    );
  }
}
