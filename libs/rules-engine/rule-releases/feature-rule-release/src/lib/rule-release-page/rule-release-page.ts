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
import { Release, releaseTitle } from '@marketplace/entities/release/model';
import {
  ReleaseCard,
  ReleaseHighlight,
  ReleaseInspector,
  ReleaseLabel,
  ReleaseTitlePipe,
} from '@marketplace/entities/release/ui';
import { RuleReleasesStore } from '@marketplace/rules-engine/rule-releases/data-access';
import { RuleReleasePageFacts } from '../rule-release-page-facts/rule-release-page-facts';
import { RuleReleasePageStory } from '../rule-release-page-story/rule-release-page-story';

/** The rules in it, when it went live and how it behaved. */
@Component({
  selector: 'rules-engine-rule-release-page',
  imports: [
    ActionsMenu,
    Alert,
    Arrangement,
    Each,
    LoadFailure,
    LoadingState,
    PageLayout,
    RecordHeading,
    ReleaseCard,
    ReleaseHighlight,
    ReleaseInspector,
    ReleaseLabel,
    ReleaseTitlePipe,
    RuleReleasePageFacts,
    RuleReleasePageStory,
    Slot,
    TextPipe,
  ],
  templateUrl: './rule-release-page.html',
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
  `,
})
export class RuleReleasePage {
  private readonly store = inject(RuleReleasesStore);
  private readonly permissions = inject(Permissions);
  protected readonly canEdit = computed(() =>
    this.permissions.can('rules-engine.rule-releases.manage'),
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

  constructor() {
    describePage(() => {
      const release = this.release.hasValue()
        ? this.release.value()
        : undefined;
      return {
        title: release ? releaseTitle(release) : 'Rule release',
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
