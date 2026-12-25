import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Video } from '@marketplace/design-system/video';
import { LengthPipe } from '@marketplace/fields/shared';
import { VideoValue, readVideo } from '../video';

/** Video on the page of a listing. */
@Component({
  selector: 'field-video-display',
  imports: [LengthPipe, TextPipe, Video],
  template: `
    @if (value(); as video) {
      @if (video.url) {
        <figure>
          <ds-video
            [src]="video.url"
            [poster]="video.poster"
            [label]="video.title || attribute().label | text"
            [playLabel]="'Play' | text"
          />
          <figcaption>
            {{ video.title | text }} {{ video.seconds | length }}
          </figcaption>
        </figure>
      }
    }
  `,
  styles: `
    figure {
      margin: 0;
    }
    figcaption {
      margin-block-start: var(--space);
      color: var(--color-text-muted);
      font-size: 0.875em;
    }
  `,
})
export class VideoDisplay {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<VideoValue | undefined, unknown>(undefined, {
    transform: readVideo,
  });
}
