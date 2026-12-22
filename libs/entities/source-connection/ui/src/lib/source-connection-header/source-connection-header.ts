import { Component, computed, input } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { Icon } from '@marketplace/design-system/icon';
import {
  SOURCE_CONNECTION_SCHEDULE_OPTIONS,
  SourceConnection,
  sourceConnectionOption,
} from '@marketplace/entities/source-connection/model';

import { SourceConnectionHighlight } from '../source-connection-highlight/source-connection-highlight';
import { SourceConnectionLabel } from '../source-connection-label/source-connection-label';
import { SourceConnectionTitlePipe } from '../source-connection-title-pipe';

/** The top of a page about one connected source. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-source-connection-header',
  imports: [
    Badge,
    Icon,
    NumberPipe,
    SourceConnectionHighlight,
    SourceConnectionLabel,
    SourceConnectionTitlePipe,
    TextPipe,
  ],
  templateUrl: './source-connection-header.html',
  styleUrl: './source-connection-header.scss',
})
export class SourceConnectionHeader {
  readonly sourceConnection = input.required<SourceConnection>();

  protected readonly scheduleOption = computed(() =>
    sourceConnectionOption(
      SOURCE_CONNECTION_SCHEDULE_OPTIONS,
      this.sourceConnection().schedule,
    ),
  );
}
