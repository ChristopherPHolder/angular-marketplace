import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { JOB_STATUSES, Job, jobOption } from '@marketplace/entities/job/model';

/** Where it stands, in a word and a color: draft, open, paused, filled, closed. */
@Component({
  selector: 'entity-job-label',
  imports: [Badge, TextPipe],
  templateUrl: './job-label.html',
  styleUrl: './job-label.scss',
})
export class JobLabel {
  readonly job = input.required<Job>();

  protected readonly status = computed(() =>
    jobOption(JOB_STATUSES, this.job().status),
  );
}
