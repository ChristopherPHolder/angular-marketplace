import { Component, input, signal } from '@angular/core';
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

/** Everything about one connected source beside a list, in groups that fold. */
@Component({
  selector: 'entity-source-connection-detail-panel',
  imports: [DatePipe, NumberPipe, SourceConnectionTitlePipe, TextPipe],
  templateUrl: './source-connection-detail-panel.html',
  styleUrl: './source-connection-detail-panel.scss',
})
export class SourceConnectionDetailPanel {
  readonly sourceConnection = input.required<SourceConnection>();

  protected readonly copied = signal(false);
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly SOURCE_CONNECTION_SCHEDULE_OPTIONS =
    SOURCE_CONNECTION_SCHEDULE_OPTIONS;

  protected async copy(): Promise<void> {
    await globalThis.navigator?.clipboard?.writeText(
      this.sourceConnection().id,
    );
    this.copied.set(true);
  }
}
