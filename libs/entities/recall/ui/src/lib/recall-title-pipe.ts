import { Pipe, PipeTransform } from '@angular/core';
import { Recall, recallTitle } from '@marketplace/entities/recall/model';

/** What it is called: `{{ recall | recallTitle }}`. Nothing while there is none. */
@Pipe({ name: 'recallTitle' })
export class RecallTitlePipe implements PipeTransform {
  transform(recall: Recall | null | undefined): string {
    return recall ? recallTitle(recall) : '';
  }
}
