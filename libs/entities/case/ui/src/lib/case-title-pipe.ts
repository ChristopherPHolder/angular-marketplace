import { Pipe, PipeTransform } from '@angular/core';
import { Case, caseTitle } from '@marketplace/entities/case/model';

/** What it is called: `{{ case | caseTitle }}`. Nothing while there is none. */
@Pipe({ name: 'caseTitle' })
export class CaseTitlePipe implements PipeTransform {
  transform(supportCase: Case | null | undefined): string {
    return supportCase ? caseTitle(supportCase) : '';
  }
}
