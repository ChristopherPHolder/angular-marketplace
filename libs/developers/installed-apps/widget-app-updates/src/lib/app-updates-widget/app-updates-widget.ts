import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { InstalledAppsStore } from '@marketplace/developers/installed-apps/data-access';
import { InstalledAppCard } from '@marketplace/entities/installed-app/ui';
import {
  AppUpdatesOptions,
  readAppUpdatesOptions,
} from '../app-updates-options';

/** Apps that ask for something new. */
@Component({
  selector: 'developers-app-updates-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    InstalledAppCard,
    LoadingState,
    TextPipe,
  ],
  templateUrl: './app-updates-widget.html',
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.375rem / 1.3 var(--font-heading);
      text-wrap: balance;
    }
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && ((installedApps.hasValue() && !installedApps.value().items.length))`,
  },
})
export class AppUpdatesWidget {
  private readonly widget = injectWidget<AppUpdatesOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(InstalledAppsStore);
  protected readonly options = readAppUpdatesOptions(this.widget.options);
  protected readonly installedApps = this.store.list(() => ({
    filters: { status: 'asks' },
    pageSize: this.options.count,
  }));
}
