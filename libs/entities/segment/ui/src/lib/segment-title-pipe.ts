import { Pipe, PipeTransform } from '@angular/core';
import { Segment, segmentTitle } from '@marketplace/entities/segment/model';

/** What it is called: `{{ segment | segmentTitle }}`. Nothing while there is none. */
@Pipe({ name: 'segmentTitle' })
export class SegmentTitlePipe implements PipeTransform {
  transform(segment: Segment | null | undefined): string {
    return segment ? segmentTitle(segment) : '';
  }
}
