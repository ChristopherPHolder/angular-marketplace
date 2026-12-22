import { Pipe, PipeTransform } from '@angular/core';
import { Season, seasonTitle } from '@marketplace/entities/season/model';

/** What it is called: `{{ season | seasonTitle }}`. Nothing while there is none. */
@Pipe({ name: 'seasonTitle' })
export class SeasonTitlePipe implements PipeTransform {
  transform(season: Season | null | undefined): string {
    return season ? seasonTitle(season) : '';
  }
}
