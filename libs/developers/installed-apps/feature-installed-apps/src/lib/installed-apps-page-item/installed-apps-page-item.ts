import { Component, input } from '@angular/core';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Icon } from '@marketplace/design-system/icon';
import { InstalledApp } from '@marketplace/entities/installed-app/model';
import { InstalledAppTitlePipe } from '@marketplace/entities/installed-app/ui';

/** Tells one of the installed apps from the others. */
@Component({
  selector: 'developers-installed-apps-page-item',
  imports: [Icon, InstalledAppTitlePipe, MarketLink],
  template: `<span class="mark"><ds-icon name="puzzle" [size]="20" /></span>
    <div>
      <a
        class="title"
        [coreMarketLink]="
          'developers/installed-apps/app-settings/' + installedApp().id
        "
        >{{ installedApp() | installedAppTitle }}</a
      >
    </div>`,
  styles: `
    :host {
      display: grid;
      grid-template-columns: auto 1fr;
      align-items: start;
      gap: calc(var(--space) * 3);
      text-align: start;
    }
    .mark {
      inline-size: 3rem;
      aspect-ratio: 1;
      border-radius: var(--radius);
      overflow: hidden;
    }
    .mark {
      display: grid;
      place-content: center;
      background: color-mix(in srgb, var(--color-primary) 12%, transparent);
      color: var(--color-primary);
    }
    .title {
      color: inherit;
      font-weight: 600;
    }
  `,
})
export class InstalledAppsPageItem {
  readonly installedApp = input.required<InstalledApp>();
}
