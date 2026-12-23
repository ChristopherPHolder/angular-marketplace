import { Pipe, PipeTransform } from '@angular/core';
import { Till, tillTitle } from '@marketplace/entities/till/model';

/** What it is called: `{{ till | tillTitle }}`. Nothing while there is none. */
@Pipe({ name: 'tillTitle' })
export class TillTitlePipe implements PipeTransform {
  transform(till: Till | null | undefined): string {
    return till ? tillTitle(till) : '';
  }
}
