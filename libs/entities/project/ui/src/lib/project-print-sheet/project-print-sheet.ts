import { Component, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Project } from '@marketplace/entities/project/model';

import { ProjectLabel } from '../project-label/project-label';
import { ProjectTitlePipe } from '../project-title-pipe';

/** One project on a sheet of paper, with room to sign. */
@Component({
  selector: 'entity-project-print-sheet',
  imports: [
    DatePipe,
    MoneyPipe,
    NumberPipe,
    ProjectLabel,
    ProjectTitlePipe,
    TextPipe,
  ],
  templateUrl: './project-print-sheet.html',
  styleUrl: './project-print-sheet.scss',
})
export class ProjectPrintSheet {
  readonly project = input.required<Project>();

  protected print(): void {
    globalThis.print?.();
  }
}
