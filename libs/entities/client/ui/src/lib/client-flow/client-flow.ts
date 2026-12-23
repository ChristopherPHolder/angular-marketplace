import { Component, computed, input, linkedSignal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import {
  CLIENT_STATUSES,
  Client,
  nextClientStatuses,
} from '@marketplace/entities/client/model';

/** Every status one client can have, where it is now and what may come next. */
@Component({
  selector: 'entity-client-flow',
  imports: [TextPipe],
  templateUrl: './client-flow.html',
  styleUrl: './client-flow.scss',
})
export class ClientFlow {
  readonly client = input.required<Client>();

  protected readonly looking = linkedSignal(() => this.client().status);
  protected readonly steps = computed(() => {
    const next = nextClientStatuses(this.client());
    return CLIENT_STATUSES.map((status) => ({
      ...status,
      isCurrent: status.value === this.client().status,
      isNext: next.includes(status.value),
    }));
  });
  protected readonly after = computed(() => {
    const next = nextClientStatuses({
      ...this.client(),
      status: this.looking(),
    });
    return CLIENT_STATUSES.filter(({ value }) => next.includes(value));
  });
}
