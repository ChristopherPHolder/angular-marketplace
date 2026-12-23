import { Pipe, PipeTransform } from '@angular/core';
import {
  JobApplication,
  jobApplicationTitle,
} from '@marketplace/entities/job-application/model';

/** What it is called: `{{ jobApplication | jobApplicationTitle }}`. Nothing while there is none. */
@Pipe({ name: 'jobApplicationTitle' })
export class JobApplicationTitlePipe implements PipeTransform {
  transform(jobApplication: JobApplication | null | undefined): string {
    return jobApplication ? jobApplicationTitle(jobApplication) : '';
  }
}
