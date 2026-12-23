import { Component, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Card, CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { Project } from '@marketplace/entities/project/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { ProjectHighlight } from '../project-highlight/project-highlight';
import { ProjectLabel } from '../project-label/project-label';
import { ProjectTitlePipe } from '../project-title-pipe';

/** Project for a grid or a page. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-project-card',
  imports: [
    Card,
    CardLink,
    DatePipe,
    Icon,
    MarketLink,
    ProjectHighlight,
    ProjectLabel,
    ProjectTitlePipe,
    TextPipe,
  ],
  templateUrl: './project-card.html',
  styleUrl: './project-card.scss',
})
export class ProjectCard {
  readonly project = input.required<Project>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
