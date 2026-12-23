import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { ApiRequest } from '@marketplace/entities/api-request/model';

import { ApiRequestTitlePipe } from '../api-request-title-pipe';

/** What happened to one request and what is still ahead, from its dates. */
@Component({
  selector: 'entity-api-request-activity',
  imports: [ApiRequestTitlePipe, DatePipe, NumberPipe, TextPipe],
  templateUrl: './api-request-activity.html',
  styleUrl: './api-request-activity.scss',
})
export class ApiRequestActivity {
  readonly apiRequest = input.required<ApiRequest>();

  protected readonly pastOnly = signal(false);
  protected readonly moments = computed(() => {
    const now = new Date().toISOString();
    const all = [{ label: 'When', at: this.apiRequest().at }]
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
