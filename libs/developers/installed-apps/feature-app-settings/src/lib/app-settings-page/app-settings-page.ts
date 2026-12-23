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
import { Moment, Moments, NextSteps } from '@marketplace/core/processes/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { InstalledAppsStore } from '@marketplace/developers/installed-apps/data-access';
import {
  InstalledAppStatus,
  installedAppTitle,
} from '@marketplace/entities/installed-app/model';
import {
  InstalledAppCard,
  InstalledAppHighlight,
  InstalledAppInspector,
  InstalledAppLabel,
  InstalledAppTitlePipe,
} from '@marketplace/entities/installed-app/ui';
import { AppSettingsPageFacts } from '../app-settings-page-facts/app-settings-page-facts';

/** What it may see, how much it asks, and how to stop it. */
@Component({
  selector: 'developers-app-settings-page',
  imports: [
    ActionsMenu,
    Alert,
    AppSettingsPageFacts,
    Arrangement,
    Each,
    InstalledAppCard,
    InstalledAppHighlight,
    InstalledAppInspector,
    InstalledAppLabel,
    InstalledAppTitlePipe,
    LoadFailure,
    LoadingState,
    Moments,
    NextSteps,
    PageLayout,
    RecordHeading,
    Slot,
    TextPipe,
  ],
  templateUrl: './app-settings-page.html',
  styles: `
    section {
      margin-block-start: calc(var(--space) * 8);
    }
    section:first-child {
      margin-block-start: 0;
    }
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
  `,
})
export class AppSettingsPage {
  private readonly store = inject(InstalledAppsStore);

  protected readonly id = injectRouteId();
  protected readonly installedApp = this.store.one(this.id);
  private readonly around = this.store.list(() => ({ pageSize: 5 }));
  protected readonly others = computed(() =>
    this.around.hasValue()
      ? this.around.value().items.filter(({ id }) => id !== this.id())
      : [],
  );

  protected readonly moments = computed((): readonly Moment[] => {
    const installedApp = this.installedApp.hasValue()
      ? this.installedApp.value()
      : undefined;
    return [
      { label: 'Installed', at: installedApp?.installedAt },
      { label: 'Last used', at: installedApp?.lastUsedAt },
    ];
  });
  protected readonly steps = computed(() =>
    this.installedApp.hasValue()
      ? this.store.steps(this.installedApp.value())
      : [],
  );
  protected readonly moving = new Attempt();

  constructor() {
    describePage(() => {
      const installedApp = this.installedApp.hasValue()
        ? this.installedApp.value()
        : undefined;
      return {
        title: installedApp ? installedAppTitle(installedApp) : 'App settings',
        description: 'What it may see, how much it asks, and how to stop it.',
        isPrivate: true,
      };
    });
  }

  protected async move(status: InstalledAppStatus): Promise<void> {
    const installedApp = this.installedApp.value();
    if (!installedApp) return;
    await this.moving.run(async () =>
      this.installedApp.set(await this.store.move(installedApp, status)),
    );
  }
}
