import { Component, input, signal } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Project } from '@marketplace/entities/project/model';

import { ProjectTitlePipe } from '../project-title-pipe';

/** Everything about one project beside a list, in groups that fold. */
@Component({
  selector: 'entity-project-detail-panel',
  imports: [DatePipe, MoneyPipe, NumberPipe, ProjectTitlePipe, TextPipe],
  templateUrl: './project-detail-panel.html',
  styleUrl: './project-detail-panel.scss',
})
export class ProjectDetailPanel {
  readonly project = input.required<Project>();

  protected readonly copied = signal(false);

  protected async copy(): Promise<void> {
    await globalThis.navigator?.clipboard?.writeText(this.project().id);
    this.copied.set(true);
  }
}
