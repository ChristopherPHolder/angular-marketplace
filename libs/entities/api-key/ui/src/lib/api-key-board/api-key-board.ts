import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  API_KEY_MODE_OPTIONS,
  API_KEY_STATUSES,
  ApiKey,
} from '@marketplace/entities/api-key/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { ApiKeyTitlePipe } from '../api-key-title-pipe';

/** API keys in one column for each status, with what each column adds up to. */
@Component({
  selector: 'entity-api-key-board',
  imports: [ApiKeyTitlePipe, DatePipe, MarketLink, NumberPipe, TextPipe],
  templateUrl: './api-key-board.html',
  styleUrl: './api-key-board.scss',
})
export class ApiKeyBoard {
  readonly apiKeys = input.required<readonly ApiKey[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly columns = computed(() =>
    API_KEY_STATUSES.map((status) => {
      const all = this.apiKeys().filter((one) => one.status === status.value);
      return {
        status,
        all,
        sum: all.reduce(
          (total, one) => total + (one.requestsPerMinute ?? 0),
          0,
        ),
      };
    }),
  );

  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly API_KEY_MODE_OPTIONS = API_KEY_MODE_OPTIONS;
}
