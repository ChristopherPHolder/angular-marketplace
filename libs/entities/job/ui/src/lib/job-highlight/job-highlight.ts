import { Component, input } from '@angular/core';
import { MoneyPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Icon } from '@marketplace/design-system/icon';
import { Job } from '@marketplace/entities/job/model';

/** What people look for in a job. `<core-kind-highlight>` styles it. */
@Component({
  selector: 'entity-job-highlight',
  imports: [Icon, MoneyPipe, TextPipe],
  templateUrl: './job-highlight.html',
})
export class JobHighlight {
  readonly job = input.required<Job>();
}
