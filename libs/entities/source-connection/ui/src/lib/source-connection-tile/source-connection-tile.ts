import { Component, computed, input } from '@angular/core';
import { NumberPipe } from '@marketplace/core/localization/ui';
import { CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import {
  SourceConnection,
  sourceConnectionTitle,
} from '@marketplace/entities/source-connection/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

/** A small square for a shelf or a dashboard: what it is and one number. */
@Component({
  selector: 'entity-source-connection-tile',
  imports: [CardLink, Icon, MarketLink, NumberPipe],
  templateUrl: './source-connection-tile.html',
  styleUrl: './source-connection-tile.scss',
})
export class SourceConnectionTile {
  readonly sourceConnection = input.required<SourceConnection>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly title = computed(() =>
    sourceConnectionTitle(this.sourceConnection()),
  );
}
