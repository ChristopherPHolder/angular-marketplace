import { Component, computed, input, signal } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  API_REQUEST_METHOD_OPTIONS,
  ApiRequest,
} from '@marketplace/entities/api-request/model';

/** How many requests there are of each kind and what they add up to. */
@Component({
  selector: 'entity-api-request-breakdown',
  imports: [NumberPipe, TextPipe],
  templateUrl: './api-request-breakdown.html',
  styleUrl: './api-request-breakdown.scss',
})
export class ApiRequestBreakdown {
  readonly apiRequests = input.required<readonly ApiRequest[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly by = signal<'method'>('method');
  protected readonly rows = computed(() => {
    const by = this.by();
    const options: readonly { value: string; label: string }[] =
      API_REQUEST_METHOD_OPTIONS;
    const all = this.apiRequests();
    return options.map(({ value, label }) => {
      const found = all.filter((one) => one[by] === value);
      return {
        value,
        label,
        count: found.length,
        share: all.length ? found.length / all.length : 0,
        sum: found.reduce((total, one) => total + (one.statusCode ?? 0), 0),
      };
    });
  });
}
