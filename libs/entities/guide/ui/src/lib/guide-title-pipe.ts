import { Pipe, PipeTransform } from '@angular/core';
import { Guide, guideTitle } from '@marketplace/entities/guide/model';

/** What it is called: `{{ guide | guideTitle }}`. Nothing while there is none. */
@Pipe({ name: 'guideTitle' })
export class GuideTitlePipe implements PipeTransform {
  transform(guide: Guide | null | undefined): string {
    return guide ? guideTitle(guide) : '';
  }
}
