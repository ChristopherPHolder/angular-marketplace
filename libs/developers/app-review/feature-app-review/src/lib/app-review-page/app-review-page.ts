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
import { AppReviewStore } from '@marketplace/developers/app-review/data-access';
import { App, AppStatus, appTitle } from '@marketplace/entities/app/model';
import {
  AppHighlight,
  AppInspector,
  AppLabel,
  AppTile,
  AppTitlePipe,
} from '@marketplace/entities/app/ui';
import { AppReviewPageFacts } from '../app-review-page-facts/app-review-page-facts';
import { AppReviewPageStory } from '../app-review-page-story/app-review-page-story';

/** What it asks to see, and whether it needs all of it. */
@Component({
  selector: 'developers-app-review-page',
  imports: [
    ActionsMenu,
    Alert,
    AppHighlight,
    AppInspector,
    AppLabel,
    AppReviewPageFacts,
    AppReviewPageStory,
    AppTile,
    AppTitlePipe,
    Arrangement,
    Each,
    LoadFailure,
    LoadingState,
    NextSteps,
    PageLayout,
    RecordHeading,
    Slot,
    TextPipe,
  ],
  templateUrl: './app-review-page.html',
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
  `,
})
export class AppReviewPage {
  private readonly store = inject(AppReviewStore);
  private readonly permissions = inject(Permissions);
  protected readonly canEdit = computed(() =>
    this.permissions.can('developers.app-review.manage'),
  );
  protected readonly saving = new Attempt();

  protected readonly id = injectRouteId();
  protected readonly app = this.store.one(this.id);
  private readonly around = this.store.list(() => ({ pageSize: 5 }));
  protected readonly others = computed(() =>
    this.around.hasValue()
      ? this.around.value().items.filter(({ id }) => id !== this.id())
      : [],
  );

  protected readonly steps = computed(() =>
    this.app.hasValue() && this.permissions.can('developers.app-review.manage')
      ? this.store.steps(this.app.value())
      : [],
  );
  protected readonly moving = new Attempt();

  constructor() {
    describePage(() => {
      const app = this.app.hasValue() ? this.app.value() : undefined;
      return {
        title: app ? appTitle(app) : 'App review',
        description: app?.description,
        isPrivate: true,
      };
    });
  }

  protected async move(status: AppStatus): Promise<void> {
    const app = this.app.value();
    if (!app) return;
    await this.moving.run(async () =>
      this.app.set(await this.store.move(app, status)),
    );
  }
  protected async save(changes: Partial<App>): Promise<void> {
    const app = this.app.value();
    if (!app) return;
    await this.saving.run(async () =>
      this.app.set(await this.store.change(app.id, changes)),
    );
  }
}
