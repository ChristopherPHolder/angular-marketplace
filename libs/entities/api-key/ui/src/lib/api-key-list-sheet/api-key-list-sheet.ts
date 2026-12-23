import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  API_KEY_MODE_OPTIONS,
  ApiKey,
} from '@marketplace/entities/api-key/model';

import { ApiKeyTitlePipe } from '../api-key-title-pipe';

/** All aPI keys as one table for paper, with sums below. */
@Component({
  selector: 'entity-api-key-list-sheet',
  imports: [ApiKeyTitlePipe, DatePipe, NumberPipe, TextPipe],
  templateUrl: './api-key-list-sheet.html',
  styleUrl: './api-key-list-sheet.scss',
})
export class ApiKeyListSheet {
  readonly apiKeys = input.required<readonly ApiKey[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly sums = computed(() => {
    const all = this.apiKeys();
    return {
      requestsPerMinute: all.reduce(
        (total, one) => total + (one.requestsPerMinute ?? 0),
        0,
      ),
      requests: all.reduce((total, one) => total + (one.requests ?? 0), 0),
    };
  });

  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly API_KEY_MODE_OPTIONS = API_KEY_MODE_OPTIONS;

  protected print(): void {
    globalThis.print?.();
  }
}
