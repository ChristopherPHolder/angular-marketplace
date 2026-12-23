import { Component, computed, input, linkedSignal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import {
  SOURCE_CONNECTION_STATUSES,
  SourceConnection,
  nextSourceConnectionStatuses,
} from '@marketplace/entities/source-connection/model';

/** Every status one connected source can have, where it is now and what may come next. */
@Component({
  selector: 'entity-source-connection-flow',
  imports: [TextPipe],
  templateUrl: './source-connection-flow.html',
  styleUrl: './source-connection-flow.scss',
})
export class SourceConnectionFlow {
  readonly sourceConnection = input.required<SourceConnection>();

  protected readonly looking = linkedSignal(
    () => this.sourceConnection().status,
  );
  protected readonly steps = computed(() => {
    const next = nextSourceConnectionStatuses(this.sourceConnection());
    return SOURCE_CONNECTION_STATUSES.map((status) => ({
      ...status,
      isCurrent: status.value === this.sourceConnection().status,
      isNext: next.includes(status.value),
    }));
  });
  protected readonly after = computed(() => {
    const next = nextSourceConnectionStatuses({
      ...this.sourceConnection(),
      status: this.looking(),
    });
    return SOURCE_CONNECTION_STATUSES.filter(({ value }) =>
      next.includes(value),
    );
  });
}
