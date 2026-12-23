import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  API_REQUEST_METHOD_OPTIONS,
  ApiRequest,
} from '@marketplace/entities/api-request/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { ApiRequestTitlePipe } from '../api-request-title-pipe';

/** Requests in the order of when, month by month. */
@Component({
  selector: 'entity-api-request-timeline',
  imports: [ApiRequestTitlePipe, DatePipe, MarketLink, NumberPipe, TextPipe],
  templateUrl: './api-request-timeline.html',
  styleUrl: './api-request-timeline.scss',
})
export class ApiRequestTimeline {
  readonly apiRequests = input.required<readonly ApiRequest[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly oldestFirst = signal(false);
  protected readonly months = computed(() => {
    const dated = this.apiRequests()
      .filter((one) => one.at)
      .sort((a, b) => (a.at ?? '').localeCompare(b.at ?? ''));
    if (!this.oldestFirst()) dated.reverse();
    const months = new Map<string, ApiRequest[]>();
    for (const one of dated) {
      const month = (one.at ?? '').slice(0, 7);
      months.set(month, [...(months.get(month) ?? []), one]);
    }
    return [...months].map(([key, all]) => ({ key: `${key}-01`, all }));
  });
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly API_REQUEST_METHOD_OPTIONS = API_REQUEST_METHOD_OPTIONS;
}
