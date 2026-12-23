import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  SOURCE_CONNECTION_SCHEDULE_OPTIONS,
  SOURCE_CONNECTION_STATUSES,
  SourceConnection,
} from '@marketplace/entities/source-connection/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { SourceConnectionTitlePipe } from '../source-connection-title-pipe';

/** Connected sources in one column for each status, with what each column adds up to. */
@Component({
  selector: 'entity-source-connection-board',
  imports: [
    DatePipe,
    MarketLink,
    NumberPipe,
    SourceConnectionTitlePipe,
    TextPipe,
  ],
  templateUrl: './source-connection-board.html',
  styleUrl: './source-connection-board.scss',
})
export class SourceConnectionBoard {
  readonly sourceConnections = input.required<readonly SourceConnection[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly columns = computed(() =>
    SOURCE_CONNECTION_STATUSES.map((status) => {
      const all = this.sourceConnections().filter(
        (one) => one.status === status.value,
      );
      return {
        status,
        all,
        sum: all.reduce((total, one) => total + (one.items ?? 0), 0),
      };
    }),
  );

  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly SOURCE_CONNECTION_SCHEDULE_OPTIONS =
    SOURCE_CONNECTION_SCHEDULE_OPTIONS;
}
