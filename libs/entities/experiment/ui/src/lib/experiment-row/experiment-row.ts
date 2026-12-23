import { Component, input } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { Experiment } from '@marketplace/entities/experiment/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { ExperimentLabel } from '../experiment-label/experiment-label';
import { ExperimentTitlePipe } from '../experiment-title-pipe';

/** One line in a list. Facts leave from the right when there is less room. */
@Component({
  selector: 'entity-experiment-row',
  imports: [
    CardLink,
    ExperimentLabel,
    ExperimentTitlePipe,
    Icon,
    MarketLink,
    NumberPipe,
    TextPipe,
  ],
  templateUrl: './experiment-row.html',
  styleUrl: './experiment-row.scss',
})
export class ExperimentRow {
  readonly experiment = input.required<Experiment>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
