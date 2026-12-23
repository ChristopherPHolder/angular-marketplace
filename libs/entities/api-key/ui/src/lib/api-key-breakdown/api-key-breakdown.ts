import { Component, computed, input, signal } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  API_KEY_MODE_OPTIONS,
  API_KEY_STATUSES,
  ApiKey,
} from '@marketplace/entities/api-key/model';

/** How many aPI keys there are of each kind and what they add up to. */
@Component({
  selector: 'entity-api-key-breakdown',
  imports: [NumberPipe, TextPipe],
  templateUrl: './api-key-breakdown.html',
  styleUrl: './api-key-breakdown.scss',
})
export class ApiKeyBreakdown {
  readonly apiKeys = input.required<readonly ApiKey[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly by = signal<'status' | 'mode'>('status');
  protected readonly rows = computed(() => {
    const by = this.by();
    const options: readonly { value: string; label: string }[] =
      by === 'status' ? API_KEY_STATUSES : API_KEY_MODE_OPTIONS;
    const all = this.apiKeys();
    return options.map(({ value, label }) => {
      const found = all.filter((one) => one[by] === value);
      return {
        value,
        label,
        count: found.length,
        share: all.length ? found.length / all.length : 0,
        sum: found.reduce(
          (total, one) => total + (one.requestsPerMinute ?? 0),
          0,
        ),
      };
    });
  });
}
