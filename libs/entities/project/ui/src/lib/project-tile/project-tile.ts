import { Component, input } from '@angular/core';
import { MoneyPipe } from '@marketplace/core/localization/ui';
import { CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { Project } from '@marketplace/entities/project/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { ProjectTitlePipe } from '../project-title-pipe';

/** A small square for a shelf or a dashboard: what it is and one number. */
@Component({
  selector: 'entity-project-tile',
  imports: [CardLink, Icon, MarketLink, MoneyPipe, ProjectTitlePipe],
  templateUrl: './project-tile.html',
  styleUrl: './project-tile.scss',
})
export class ProjectTile {
  readonly project = input.required<Project>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
