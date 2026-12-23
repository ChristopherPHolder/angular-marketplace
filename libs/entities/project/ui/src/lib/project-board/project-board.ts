import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { PROJECT_STATUSES, Project } from '@marketplace/entities/project/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { ProjectTitlePipe } from '../project-title-pipe';

/** Projects in one column for each status, with what each column adds up to. */
@Component({
  selector: 'entity-project-board',
  imports: [
    DatePipe,
    MarketLink,
    MoneyPipe,
    NumberPipe,
    ProjectTitlePipe,
    TextPipe,
  ],
  templateUrl: './project-board.html',
  styleUrl: './project-board.scss',
})
export class ProjectBoard {
  readonly projects = input.required<readonly Project[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly columns = computed(() =>
    PROJECT_STATUSES.map((status) => {
      const all = this.projects().filter((one) => one.status === status.value);
      return {
        status,
        all,
        sum: all.reduce((total, one) => total + (one.budget?.amount ?? 0), 0),
      };
    }),
  );
  protected readonly currency = computed(
    () => this.projects().find((one) => one.budget)?.budget?.currency ?? 'EUR',
  );
}
