import { Component, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Card, CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { Experiment } from '@marketplace/entities/experiment/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { ExperimentHighlight } from '../experiment-highlight/experiment-highlight';
import { ExperimentLabel } from '../experiment-label/experiment-label';
import { ExperimentTitlePipe } from '../experiment-title-pipe';

/** Experiment for a grid or a page. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-experiment-card',
  imports: [
    Card,
    CardLink,
    DatePipe,
    ExperimentHighlight,
    ExperimentLabel,
    ExperimentTitlePipe,
    Icon,
    MarketLink,
    TextPipe,
  ],
  templateUrl: './experiment-card.html',
  styleUrl: './experiment-card.scss',
})
export class ExperimentCard {
  readonly experiment = input.required<Experiment>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
