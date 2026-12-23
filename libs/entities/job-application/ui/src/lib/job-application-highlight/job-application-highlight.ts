import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Icon } from '@marketplace/design-system/icon';
import { Rating } from '@marketplace/design-system/rating';
import {
  JobApplication,
  averageScore,
  isAnswerLate,
} from '@marketplace/entities/job-application/model';

/** What people look for in an applicant. Every larger view has it in it. */
@Component({
  selector: 'entity-job-application-highlight',
  imports: [Icon, Rating, TextPipe],
  templateUrl: './job-application-highlight.html',
  styleUrl: './job-application-highlight.scss',
})
export class JobApplicationHighlight {
  readonly jobApplication = input.required<JobApplication>();

  protected readonly score = computed(() =>
    averageScore(this.jobApplication().scores),
  );
  protected readonly isLate = computed(() =>
    isAnswerLate(this.jobApplication()),
  );
}
