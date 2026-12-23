import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { ApiKey } from '@marketplace/entities/api-key/model';

import { ApiKeyTitlePipe } from '../api-key-title-pipe';

/** What happened to one aPI key and what is still ahead, from its dates. */
@Component({
  selector: 'entity-api-key-activity',
  imports: [ApiKeyTitlePipe, DatePipe, NumberPipe, TextPipe],
  templateUrl: './api-key-activity.html',
  styleUrl: './api-key-activity.scss',
})
export class ApiKeyActivity {
  readonly apiKey = input.required<ApiKey>();

  protected readonly pastOnly = signal(false);
  protected readonly moments = computed(() => {
    const now = new Date().toISOString();
    const all = [
      { label: 'Made', at: this.apiKey().createdAt },
      { label: 'Valid until', at: this.apiKey().expiresAt },
      { label: 'Last used', at: this.apiKey().lastUsedAt },
    ]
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
