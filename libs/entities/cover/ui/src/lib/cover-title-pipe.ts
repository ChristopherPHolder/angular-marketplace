import { Pipe, PipeTransform } from '@angular/core';
import { Cover, coverTitle } from '@marketplace/entities/cover/model';

/** What it is called: `{{ cover | coverTitle }}`. Nothing while there is none. */
@Pipe({ name: 'coverTitle' })
export class CoverTitlePipe implements PipeTransform {
  transform(cover: Cover | null | undefined): string {
    return cover ? coverTitle(cover) : '';
  }
}
