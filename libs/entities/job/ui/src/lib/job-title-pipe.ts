import { Pipe, PipeTransform } from '@angular/core';
import { Job, jobTitle } from '@marketplace/entities/job/model';

/** What it is called: `{{ job | jobTitle }}`. Nothing while there is none. */
@Pipe({ name: 'jobTitle' })
export class JobTitlePipe implements PipeTransform {
  transform(job: Job | null | undefined): string {
    return job ? jobTitle(job) : '';
  }
}
