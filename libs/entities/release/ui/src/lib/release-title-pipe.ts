import { Pipe, PipeTransform } from '@angular/core';
import { Release, releaseTitle } from '@marketplace/entities/release/model';

/** What it is called: `{{ release | releaseTitle }}`. Nothing while there is none. */
@Pipe({ name: 'releaseTitle' })
export class ReleaseTitlePipe implements PipeTransform {
  transform(release: Release | null | undefined): string {
    return release ? releaseTitle(release) : '';
  }
}
