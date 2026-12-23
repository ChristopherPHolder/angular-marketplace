import { Pipe, PipeTransform } from '@angular/core';
import { LiveShow, liveShowTitle } from '@marketplace/entities/live-show/model';

/** What it is called: `{{ liveShow | liveShowTitle }}`. Nothing while there is none. */
@Pipe({ name: 'liveShowTitle' })
export class LiveShowTitlePipe implements PipeTransform {
  transform(liveShow: LiveShow | null | undefined): string {
    return liveShow ? liveShowTitle(liveShow) : '';
  }
}
