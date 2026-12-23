import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { App } from '@marketplace/entities/app/model';

import { AppTitlePipe } from '../app-title-pipe';

/** What happened to one app and what is still ahead, from its dates. */
@Component({
  selector: 'entity-app-activity',
  imports: [AppTitlePipe, DatePipe, NumberPipe, TextPipe],
  templateUrl: './app-activity.html',
  styleUrl: './app-activity.scss',
})
export class AppActivity {
  readonly app = input.required<App>();

  protected readonly pastOnly = signal(false);
  protected readonly moments = computed(() => {
    const now = new Date().toISOString();
    const all = [{ label: 'Changed', at: this.app().updatedAt }]
      .flatMap(({ label, at }) =>
        at ? [{ label, at, isAhead: at > now }] : [],
      )
      .filter(({ isAhead }) => !this.pastOnly() || !isAhead)
      .sort((a, b) => a.at.localeCompare(b.at));
    return all.map((moment, index) => ({
      ...moment,
      days: index
        ? Math.round(
            (Date.parse(moment.at) - Date.parse(all[index - 1].at)) /
              86_400_000,
          )
        : undefined,
    }));
  });
}
