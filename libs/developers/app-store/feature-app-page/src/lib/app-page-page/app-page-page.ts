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
import { AppStoreStore } from '@marketplace/developers/app-store/data-access';
import { App, appTitle } from '@marketplace/entities/app/model';
import {
  AppHighlight,
  AppInspector,
  AppLabel,
  AppTile,
  AppTitlePipe,
} from '@marketplace/entities/app/ui';
import { AppPagePageFacts } from '../app-page-page-facts/app-page-page-facts';
import { AppPagePageStory } from '../app-page-page-story/app-page-page-story';

/** What it does, what it may see, and what others say. */
@Component({
  selector: 'developers-app-page-page',
  imports: [
    ActionsMenu,
    Alert,
    AppHighlight,
    AppInspector,
    AppLabel,
    AppPagePageFacts,
    AppPagePageStory,
    AppTile,
    AppTitlePipe,
    Arrangement,
    Each,
    LoadFailure,
    LoadingState,
    PageLayout,
    RecordHeading,
    Slot,
    TextPipe,
  ],
  templateUrl: './app-page-page.html',
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
  `,
})
export class AppPagePage {
  private readonly store = inject(AppStoreStore);

  protected readonly saving = new Attempt();

  protected readonly id = injectRouteId();
  protected readonly app = this.store.one(this.id);
  private readonly around = this.store.list(() => ({ pageSize: 5 }));
  protected readonly others = computed(() =>
    this.around.hasValue()
      ? this.around.value().items.filter(({ id }) => id !== this.id())
      : [],
  );

  constructor() {
    describePage(() => {
      const app = this.app.hasValue() ? this.app.value() : undefined;
      return {
        title: app ? appTitle(app) : 'App page',
        description: app?.description,
        isPrivate: true,
      };
    });
  }

  protected async save(changes: Partial<App>): Promise<void> {
    const app = this.app.value();
    if (!app) return;
    await this.saving.run(async () =>
      this.app.set(await this.store.change(app.id, changes)),
    );
  }
}
