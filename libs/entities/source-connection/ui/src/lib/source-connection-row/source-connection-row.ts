import { Component, computed, input } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import {
  SOURCE_CONNECTION_SCHEDULE_OPTIONS,
  SOURCE_CONNECTION_STATUSES,
  SourceConnection,
  sourceConnectionOption,
  sourceConnectionTitle,
} from '@marketplace/entities/source-connection/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

/** One line in a list. Facts leave from the right when there is less room. */
@Component({
  selector: 'entity-source-connection-row',
  imports: [Badge, CardLink, Icon, MarketLink, NumberPipe, TextPipe],
  templateUrl: './source-connection-row.html',
  styleUrl: './source-connection-row.scss',
})
export class SourceConnectionRow {
  readonly sourceConnection = input.required<SourceConnection>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly title = computed(() =>
    sourceConnectionTitle(this.sourceConnection()),
  );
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
