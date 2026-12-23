import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  API_KEY_MODE_OPTIONS,
  ApiKey,
} from '@marketplace/entities/api-key/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { ApiKeyTitlePipe } from '../api-key-title-pipe';

/** API keys in the order of valid until, month by month. */
@Component({
  selector: 'entity-api-key-timeline',
  imports: [ApiKeyTitlePipe, DatePipe, MarketLink, NumberPipe, TextPipe],
  templateUrl: './api-key-timeline.html',
  styleUrl: './api-key-timeline.scss',
})
export class ApiKeyTimeline {
  readonly apiKeys = input.required<readonly ApiKey[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly oldestFirst = signal(false);
  protected readonly months = computed(() => {
    const dated = this.apiKeys()
      .filter((one) => one.expiresAt)
      .sort((a, b) => (a.expiresAt ?? '').localeCompare(b.expiresAt ?? ''));
    if (!this.oldestFirst()) dated.reverse();
    const months = new Map<string, ApiKey[]>();
    for (const one of dated) {
      const month = (one.expiresAt ?? '').slice(0, 7);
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
  protected readonly API_KEY_MODE_OPTIONS = API_KEY_MODE_OPTIONS;
}
