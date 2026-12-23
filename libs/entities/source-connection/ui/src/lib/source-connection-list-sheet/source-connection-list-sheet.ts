import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  SOURCE_CONNECTION_SCHEDULE_OPTIONS,
  SourceConnection,
} from '@marketplace/entities/source-connection/model';

import { SourceConnectionTitlePipe } from '../source-connection-title-pipe';

/** All connected sources as one table for paper, with sums below. */
@Component({
  selector: 'entity-source-connection-list-sheet',
  imports: [DatePipe, NumberPipe, SourceConnectionTitlePipe, TextPipe],
  templateUrl: './source-connection-list-sheet.html',
  styleUrl: './source-connection-list-sheet.scss',
})
export class SourceConnectionListSheet {
  readonly sourceConnections = input.required<readonly SourceConnection[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly sums = computed(() => {
    const all = this.sourceConnections();
    return {
      items: all.reduce((total, one) => total + (one.items ?? 0), 0),
      milliseconds: all.reduce(
        (total, one) => total + (one.milliseconds ?? 0),
        0,
      ),
    };
  });

  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly SOURCE_CONNECTION_SCHEDULE_OPTIONS =
    SOURCE_CONNECTION_SCHEDULE_OPTIONS;

  protected print(): void {
    globalThis.print?.();
  }
}
