import { Pipe, PipeTransform } from '@angular/core';
import { Training, trainingTitle } from '@marketplace/entities/training/model';

/** What it is called: `{{ training | trainingTitle }}`. Nothing while there is none. */
@Pipe({ name: 'trainingTitle' })
export class TrainingTitlePipe implements PipeTransform {
  transform(training: Training | null | undefined): string {
    return training ? trainingTitle(training) : '';
  }
}
