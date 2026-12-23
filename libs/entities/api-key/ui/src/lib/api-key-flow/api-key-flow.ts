import { Component, computed, input, linkedSignal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import {
  API_KEY_STATUSES,
  ApiKey,
  nextApiKeyStatuses,
} from '@marketplace/entities/api-key/model';

/** Every status one aPI key can have, where it is now and what may come next. */
@Component({
  selector: 'entity-api-key-flow',
  imports: [TextPipe],
  templateUrl: './api-key-flow.html',
  styleUrl: './api-key-flow.scss',
})
export class ApiKeyFlow {
  readonly apiKey = input.required<ApiKey>();

  protected readonly looking = linkedSignal(() => this.apiKey().status);
  protected readonly steps = computed(() => {
    const next = nextApiKeyStatuses(this.apiKey());
    return API_KEY_STATUSES.map((status) => ({
      ...status,
      isCurrent: status.value === this.apiKey().status,
      isNext: next.includes(status.value),
    }));
  });
  protected readonly after = computed(() => {
    const next = nextApiKeyStatuses({
      ...this.apiKey(),
      status: this.looking(),
    });
    return API_KEY_STATUSES.filter(({ value }) => next.includes(value));
  });
}
