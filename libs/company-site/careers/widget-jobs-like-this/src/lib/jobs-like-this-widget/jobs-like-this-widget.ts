import { Component, computed, inject } from '@angular/core';
import { Careers } from '@marketplace/company-site/careers/data-access';
import { Part } from '@marketplace/company-site/parts/ui';
import { KindCard } from '@marketplace/core/kinds/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { jobsLike } from '@marketplace/entities/job/model';
import { JOB_VIEWS } from '@marketplace/entities/job/ui';
import {
  JobsLikeThisOptions,
  readJobsLikeThisOptions,
} from '../jobs-like-this-options';

/** Other jobs for somebody who reads about one: the same team first, then the same city. */
@Component({
  selector: 'company-site-jobs-like-this-widget',
  imports: [KindCard, Part],
  template: `<company-site-part [heading]="heading">
    <ul>
      @for (job of jobs(); track job.id) {
        <li>
          <core-kind-card
            [views]="jobViews"
            [one]="job"
            [link]="'company-site/careers/job/' + job.id"
          />
        </li>
      }
    </ul>
  </company-site-part>`,
  styleUrl: './jobs-like-this-widget.scss',
  host: { '[hidden]': '!jobs().length' },
})
export class JobsLikeThisWidget {
  protected readonly jobViews = JOB_VIEWS;
  private readonly widget = injectWidget<JobsLikeThisOptions>();
  private readonly careers = inject(Careers);
  private readonly options = readJobsLikeThisOptions(this.widget.options);
  private readonly open = this.careers.open();
  private readonly job = this.careers.job(() => this.widget.context['jobId']);

  protected readonly heading = this.widget.label ? '' : this.options.heading;
  protected readonly jobs = computed(() =>
    this.job.hasValue()
      ? jobsLike(this.job.value(), this.open.jobs(), this.options.count)
      : [],
  );
}
