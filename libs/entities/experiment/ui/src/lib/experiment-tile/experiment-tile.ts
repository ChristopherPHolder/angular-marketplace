import { Component, input } from '@angular/core';
import { NumberPipe } from '@marketplace/core/localization/ui';
import { CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { Experiment } from '@marketplace/entities/experiment/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { ExperimentTitlePipe } from '../experiment-title-pipe';

/** A small square for a shelf or a dashboard: what it is and one number. */
@Component({
  selector: 'entity-experiment-tile',
  imports: [CardLink, ExperimentTitlePipe, Icon, MarketLink, NumberPipe],
  templateUrl: './experiment-tile.html',
  styleUrl: './experiment-tile.scss',
})
export class ExperimentTile {
  readonly experiment = input.required<Experiment>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
