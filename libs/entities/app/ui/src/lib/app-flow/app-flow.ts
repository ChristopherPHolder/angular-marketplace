import { Component, computed, input, linkedSignal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import {
  APP_STATUSES,
  App,
  nextAppStatuses,
} from '@marketplace/entities/app/model';

/** Every status one app can have, where it is now and what may come next. */
@Component({
  selector: 'entity-app-flow',
  imports: [TextPipe],
  templateUrl: './app-flow.html',
  styleUrl: './app-flow.scss',
})
export class AppFlow {
  readonly app = input.required<App>();

  protected readonly looking = linkedSignal(() => this.app().status);
  protected readonly steps = computed(() => {
    const next = nextAppStatuses(this.app());
    return APP_STATUSES.map((status) => ({
      ...status,
      isCurrent: status.value === this.app().status,
      isNext: next.includes(status.value),
    }));
  });
  protected readonly after = computed(() => {
    const next = nextAppStatuses({ ...this.app(), status: this.looking() });
    return APP_STATUSES.filter(({ value }) => next.includes(value));
  });
}
