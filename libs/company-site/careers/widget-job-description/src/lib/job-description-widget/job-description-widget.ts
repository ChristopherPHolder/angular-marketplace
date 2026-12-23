import { Component, computed, inject } from '@angular/core';
import { Careers } from '@marketplace/company-site/careers/data-access';
import { LoadFailure } from '@marketplace/core/errors/ui';
import {
  ChoicePipe,
  DatePipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { Modules } from '@marketplace/core/modules/util';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Alert } from '@marketplace/design-system/alert';
import { Button } from '@marketplace/design-system/button';
import { Icon } from '@marketplace/design-system/icon';
import { Link } from '@marketplace/design-system/link';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  JOB_KIND_OPTIONS,
  JOB_LEVEL_OPTIONS,
  JOB_TEAM_OPTIONS,
  JOB_WORKPLACE_OPTIONS,
  Job,
  isJobTaking,
} from '@marketplace/entities/job/model';
import { JobHighlight } from '@marketplace/entities/job/ui';
import {
  JobDescriptionOptions,
  readJobDescriptionOptions,
} from '../job-description-options';

/** One job: what it is, what it pays, and the way to apply. Also what to do when it is taken. */
@Component({
  selector: 'company-site-job-description-widget',
  imports: [
    Alert,
    Button,
    ChoicePipe,
    DatePipe,
    Icon,
    JobHighlight,
    Link,
    LoadFailure,
    LoadingState,
    MarketLink,
    TextPipe,
  ],
  templateUrl: './job-description-widget.html',
  styleUrl: './job-description-widget.scss',
})
export class JobDescriptionWidget {
  private readonly widget = injectWidget<JobDescriptionOptions>();
  private readonly careers = inject(Careers);
  private readonly modules = inject(Modules);

  protected readonly options = readJobDescriptionOptions(this.widget.options);
  protected readonly loaded = this.careers.job(
    () => this.widget.context['jobId'],
  );
  protected readonly job = computed(() =>
    this.loaded.hasValue() ? this.loaded.value() : undefined,
  );
  protected readonly isTaking = computed(() => {
    const job = this.job();
    return !!job && isJobTaking(job);
  });
  /** Somebody has to read what comes in through it. */
  protected readonly hasForm = computed(() =>
    this.modules.isOn('company-site/applications'),
  );
  protected readonly kinds = JOB_KIND_OPTIONS;
  protected readonly levels = JOB_LEVEL_OPTIONS;
  protected readonly teams = JOB_TEAM_OPTIONS;
  protected readonly workplaces = JOB_WORKPLACE_OPTIONS;

  constructor() {
    this.careers.describe(this.loaded);
  }

  /** Whoever reads it knows which job it is about. */
  protected emailFor({ title }: Job): string {
    return `mailto:${this.options.applyTo}?subject=${encodeURIComponent(title)}`;
  }
}
