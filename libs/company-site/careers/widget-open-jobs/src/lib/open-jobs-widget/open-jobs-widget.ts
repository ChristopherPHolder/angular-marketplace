import { Component, computed, inject } from '@angular/core';
import { Careers } from '@marketplace/company-site/careers/data-access';
import { Part } from '@marketplace/company-site/parts/ui';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import {
  ChoicePipe,
  MoneyPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { injectListAddress } from '@marketplace/core/navigation/data-access';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Badge } from '@marketplace/design-system/badge';
import { Button } from '@marketplace/design-system/button';
import { Chip, ChipGroup } from '@marketplace/design-system/chip';
import { SearchField } from '@marketplace/design-system/search-field';
import { Select } from '@marketplace/design-system/select';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  JOB_KIND_OPTIONS,
  JOB_TEAM_OPTIONS,
  JOB_WORKPLACE_OPTIONS,
  Job,
  daysToApply,
} from '@marketplace/entities/job/model';
import { matchesSearch } from '@marketplace/toolkit/text';
import { OpenJobsOptions, readOpenJobsOptions } from '../open-jobs-options';

const DAY = 86_400_000;

/**
 * Every job somebody can apply for, by team. What people look for is in the
 * address, so they can send it to a friend.
 */
@Component({
  selector: 'company-site-open-jobs-widget',
  imports: [
    Badge,
    Button,
    Chip,
    ChipGroup,
    ChoicePipe,
    ErrorMessage,
    LoadingState,
    MarketLink,
    MoneyPipe,
    Part,
    SearchField,
    Select,
    TextPipe,
  ],
  templateUrl: './open-jobs-widget.html',
  styleUrl: './open-jobs-widget.scss',
})
export class OpenJobsWidget {
  private readonly widget = injectWidget<OpenJobsOptions>();
  private readonly options = readOpenJobsOptions(this.widget.options);

  protected readonly heading = this.widget.label ? '' : this.options.heading;
  protected readonly loaded = inject(Careers).open();
  protected readonly address = injectListAddress({
    sort: '-publishedAt',
    filters: ['team', 'city', 'workplace'],
  });
  protected readonly kinds = JOB_KIND_OPTIONS;
  protected readonly workplaces = JOB_WORKPLACE_OPTIONS;

  /** Whatever fits, in any team: so every team can say how many there are. */
  private readonly inAnyTeam = computed(() => {
    const { city, workplace } = this.address.filters();
    return this.loaded
      .jobs()
      .filter(
        (job) =>
          (!city || job.city === city) &&
          (!workplace || job.workplace === workplace) &&
          matchesSearch(
            [job.title, job.summary, ...job.skills].join(' '),
            this.address.text(),
          ),
      );
  });
  protected readonly count = computed(() =>
    this.teams().reduce(
      (sum, { jobs, isShown }) => sum + (isShown ? jobs.length : 0),
      0,
    ),
  );
  /** Only teams that look for somebody at all, also while the search finds nothing there. */
  protected readonly teams = computed(() => {
    const { team } = this.address.filters();
    return JOB_TEAM_OPTIONS.filter(({ value }) =>
      this.loaded.jobs().some((job) => job.team === value),
    ).map(({ value, label }) => ({
      value,
      label,
      isChosen: team === value,
      isShown: !team || team === value,
      jobs: this.inAnyTeam()
        .filter((job) => job.team === value)
        .map((job) => ({ ...job, ...this.timeOf(job) })),
    }));
  });
  protected readonly cities = computed(() =>
    [...new Set(this.loaded.jobs().map(({ city }) => city))].sort((a, b) =>
      a.localeCompare(b),
    ),
  );

  protected toggle(team: string): void {
    const { team: before } = this.address.filters();
    this.address.show({ team: team === before ? '' : team });
  }

  private timeOf(job: Job): { isNew: boolean; daysLeft?: number } {
    const { newDays, lastDays } = this.options;
    const daysLeft = daysToApply(job);
    const since = Date.now() - Date.parse(job.publishedAt ?? '');
    return {
      isNew: since < newDays * DAY,
      daysLeft:
        daysLeft !== undefined && daysLeft <= lastDays ? daysLeft : undefined,
    };
  }
}
