import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Link } from '@marketplace/design-system/link';
import { VideoValue, readVideo } from '../video';

/** Video in a table, one line high. */
@Component({
  selector: 'field-video-table-cell',
  imports: [Link, TextPipe],
  template: `
    @if (value(); as video) {
      @if (video.url) {
        <a dsLink look="quiet" [href]="video.url">{{
          video.title || 'Video' | text
        }}</a>
      }
    }
  `,
})
export class VideoTableCell {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<VideoValue | undefined, unknown>(undefined, {
    transform: readVideo,
  });
}
