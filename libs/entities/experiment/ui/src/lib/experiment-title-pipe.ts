import { Pipe, PipeTransform } from '@angular/core';
import {
  Experiment,
  experimentTitle,
} from '@marketplace/entities/experiment/model';

/** What it is called: `{{ experiment | experimentTitle }}`. Nothing while there is none. */
@Pipe({ name: 'experimentTitle' })
export class ExperimentTitlePipe implements PipeTransform {
  transform(experiment: Experiment | null | undefined): string {
    return experiment ? experimentTitle(experiment) : '';
  }
}
