import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Project } from '@marketplace/entities/project/model';

import { ProjectDetailPanel } from '../project-detail-panel/project-detail-panel';
import { ProjectPrintSheet } from '../project-print-sheet/project-print-sheet';
import { ProjectQuickEdit } from '../project-quick-edit/project-quick-edit';
import { ProjectActivity } from '../project-activity/project-activity';
import { ProjectFlow } from '../project-flow/project-flow';

/** More ways to look at one project. Nothing is open until somebody asks. */
@Component({
  selector: 'entity-project-inspector',
  imports: [
    ProjectActivity,
    ProjectDetailPanel,
    ProjectFlow,
    ProjectPrintSheet,
    ProjectQuickEdit,
    TextPipe,
  ],
  templateUrl: './project-inspector.html',
  styleUrl: './project-inspector.scss',
})
export class ProjectInspector {
  readonly project = input.required<Project>();
  /** Whether the page saves what the quick form changes. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly saved = output<Partial<Project>>();

  protected readonly way = signal('');
}
