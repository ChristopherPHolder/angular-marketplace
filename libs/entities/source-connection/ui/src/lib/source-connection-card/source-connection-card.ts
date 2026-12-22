import { Component, computed, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { Card, CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import {
  SOURCE_CONNECTION_STATUSES,
  SourceConnection,
  sourceConnectionOption,
  sourceConnectionTitle,
} from '@marketplace/entities/source-connection/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

import { SourceConnectionHighlight } from '../source-connection-highlight/source-connection-highlight';

/** Connected source for a grid or a page. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-source-connection-card',
  imports: [
    Badge,
    Card,
    CardLink,
    DatePipe,
    Icon,
    MarketLink,
    SourceConnectionHighlight,
    TextPipe,
  ],
  templateUrl: './source-connection-card.html',
  styleUrl: './source-connection-card.scss',
})
export class SourceConnectionCard {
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
}
