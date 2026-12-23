import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Project } from '@marketplace/entities/project/model';

import { ProjectBoard } from '../project-board/project-board';
import { ProjectMonth } from '../project-month/project-month';
import { ProjectTimeline } from '../project-timeline/project-timeline';
import { ProjectComparison } from '../project-comparison/project-comparison';
import { ProjectBreakdown } from '../project-breakdown/project-breakdown';
import { ProjectFigures } from '../project-figures/project-figures';
import { ProjectListSheet } from '../project-list-sheet/project-list-sheet';
import { ProjectBulk } from '../project-bulk/project-bulk';

/** The projects of a page, seen the way somebody picks. What is put inside is the usual list. */
@Component({
  selector: 'entity-project-ways',
  imports: [
    ProjectBoard,
    ProjectBreakdown,
    ProjectBulk,
    ProjectComparison,
    ProjectFigures,
    ProjectListSheet,
    ProjectMonth,
    ProjectTimeline,
    TextPipe,
  ],
  templateUrl: './project-ways.html',
  styleUrl: './project-ways.scss',
})
export class ProjectWays {
  readonly projects = input.required<readonly Project[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: Project['status'];
  }>();

  protected readonly way = signal('list');
}
