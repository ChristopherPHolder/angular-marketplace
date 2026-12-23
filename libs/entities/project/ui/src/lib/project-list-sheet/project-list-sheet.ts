import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Project } from '@marketplace/entities/project/model';

import { ProjectTitlePipe } from '../project-title-pipe';

/** All projects as one table for paper, with sums below. */
@Component({
  selector: 'entity-project-list-sheet',
  imports: [DatePipe, MoneyPipe, NumberPipe, ProjectTitlePipe, TextPipe],
  templateUrl: './project-list-sheet.html',
  styleUrl: './project-list-sheet.scss',
})
export class ProjectListSheet {
  readonly projects = input.required<readonly Project[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly sums = computed(() => {
    const all = this.projects();
    return {
      budget: all.reduce((total, one) => total + (one.budget?.amount ?? 0), 0),
      spent: all.reduce((total, one) => total + (one.spent?.amount ?? 0), 0),
    };
  });
  protected readonly currency = computed(
    () => this.projects().find((one) => one.budget)?.budget?.currency ?? 'EUR',
  );

  protected print(): void {
    globalThis.print?.();
  }
}
