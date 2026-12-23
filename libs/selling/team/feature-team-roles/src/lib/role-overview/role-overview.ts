import { Component, computed, input, output } from '@angular/core';
import {
  CompanyRole,
  CompanyTeam,
} from '@marketplace/core/session/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Button } from '@marketplace/design-system/button';
import { Icon } from '@marketplace/design-system/icon';
import { Table, TableContainer } from '@marketplace/design-system/table';
import { JobLevel, jobLevel, teamJobs } from '@marketplace/selling/team/util';

const LEVELS: Readonly<Record<JobLevel, string>> = {
  none: 'No',
  look: 'Only looks',
  change: 'Yes',
  partly: 'Partly',
};

/** The parts of the work, and how far each role goes there. */
@Component({
  selector: 'selling-role-overview',
  imports: [Button, Icon, Table, TableContainer, TextPipe],
  templateUrl: './role-overview.html',
  styleUrl: './role-overview.scss',
})
export class RoleOverview {
  readonly team = input.required<CompanyTeam>();
  /** What there is to do in this market. */
  readonly all = input.required<readonly string[]>();
  /** The ids of those that can be changed. */
  readonly changeable = input.required<readonly string[]>();
  readonly chosen = output<CompanyRole>();

  protected readonly columns = computed(() =>
    this.team().roles.map((role) => ({
      role,
      people: this.team().members.filter(({ roleId }) => roleId === role.id)
        .length,
      canChange: this.changeable().includes(role.id),
    })),
  );
  protected readonly rows = computed(() =>
    teamJobs(this.all()).map((job) => ({
      job,
      cells: this.team().roles.map(({ id, permissions }) => {
        const level = jobLevel(permissions, job, this.all());
        return { id, level, label: LEVELS[level] };
      }),
    })),
  );
}
