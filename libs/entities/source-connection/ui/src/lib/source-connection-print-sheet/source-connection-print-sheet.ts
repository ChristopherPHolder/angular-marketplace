import { Component, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  SOURCE_CONNECTION_SCHEDULE_OPTIONS,
  SourceConnection,
} from '@marketplace/entities/source-connection/model';

import { SourceConnectionLabel } from '../source-connection-label/source-connection-label';
import { SourceConnectionTitlePipe } from '../source-connection-title-pipe';

/** One connected source on a sheet of paper, with room to sign. */
@Component({
  selector: 'entity-source-connection-print-sheet',
  imports: [
    DatePipe,
    NumberPipe,
    SourceConnectionLabel,
    SourceConnectionTitlePipe,
    TextPipe,
  ],
  templateUrl: './source-connection-print-sheet.html',
  styleUrl: './source-connection-print-sheet.scss',
})
export class SourceConnectionPrintSheet {
  readonly sourceConnection = input.required<SourceConnection>();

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
