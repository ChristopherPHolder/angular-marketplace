import { Component, computed, input, signal } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  INSTALLED_APP_STATUSES,
  InstalledApp,
} from '@marketplace/entities/installed-app/model';

/** How many installed apps there are of each kind and what they add up to. */
@Component({
  selector: 'entity-installed-app-breakdown',
  imports: [NumberPipe, TextPipe],
  templateUrl: './installed-app-breakdown.html',
  styleUrl: './installed-app-breakdown.scss',
})
export class InstalledAppBreakdown {
  readonly installedApps = input.required<readonly InstalledApp[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly by = signal<'status'>('status');
  protected readonly rows = computed(() => {
    const by = this.by();
    const options: readonly { value: string; label: string }[] =
      INSTALLED_APP_STATUSES;
    const all = this.installedApps();
    return options.map(({ value, label }) => {
      const found = all.filter((one) => one[by] === value);
      return {
        value,
        label,
        count: found.length,
        share: all.length ? found.length / all.length : 0,
        sum: found.reduce((total, one) => total + (one.version ?? 0), 0),
      };
    });
  });
}
