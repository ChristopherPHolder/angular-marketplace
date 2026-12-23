import { Pipe, PipeTransform } from '@angular/core';
import { Absence, absenceTitle } from '@marketplace/entities/absence/model';

/** What it is called: `{{ absence | absenceTitle }}`. Nothing while there is none. */
@Pipe({ name: 'absenceTitle' })
export class AbsenceTitlePipe implements PipeTransform {
  transform(absence: Absence | null | undefined): string {
    return absence ? absenceTitle(absence) : '';
  }
}
