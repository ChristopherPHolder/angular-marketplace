import { Component, computed, input, linkedSignal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import {
  INSTALLED_APP_STATUSES,
  InstalledApp,
  nextInstalledAppStatuses,
} from '@marketplace/entities/installed-app/model';

/** Every status one installed app can have, where it is now and what may come next. */
@Component({
  selector: 'entity-installed-app-flow',
  imports: [TextPipe],
  templateUrl: './installed-app-flow.html',
  styleUrl: './installed-app-flow.scss',
})
export class InstalledAppFlow {
  readonly installedApp = input.required<InstalledApp>();

  protected readonly looking = linkedSignal(() => this.installedApp().status);
  protected readonly steps = computed(() => {
    const next = nextInstalledAppStatuses(this.installedApp());
    return INSTALLED_APP_STATUSES.map((status) => ({
      ...status,
      isCurrent: status.value === this.installedApp().status,
      isNext: next.includes(status.value),
    }));
  });
  protected readonly after = computed(() => {
    const next = nextInstalledAppStatuses({
      ...this.installedApp(),
      status: this.looking(),
    });
    return INSTALLED_APP_STATUSES.filter(({ value }) => next.includes(value));
  });
}
