import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import {
  SOURCE_CONNECTION_SCHEDULE_OPTIONS,
  SOURCE_CONNECTION_STATUSES,
  SourceConnection,
  sourceConnectionOption,
} from '@marketplace/entities/source-connection/model';

/** Everything known about it, for a details page or a print. Leaves out what isn't filled in. */
@Component({
  selector: 'entity-source-connection-summary',
  imports: [Badge, DatePipe, NumberPipe, TextPipe],
  templateUrl: './source-connection-summary.html',
  styleUrl: './source-connection-summary.scss',
})
export class SourceConnectionSummary {
  readonly sourceConnection = input.required<SourceConnection>();

  protected readonly status = computed(() =>
    sourceConnectionOption(
      SOURCE_CONNECTION_STATUSES,
      this.sourceConnection().status,
    ),
  );
  protected readonly scheduleOption = computed(() =>
    sourceConnectionOption(
      SOURCE_CONNECTION_SCHEDULE_OPTIONS,
      this.sourceConnection().schedule,
    ),
  );
}
