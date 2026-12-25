import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Icon } from '@marketplace/design-system/icon';
import { LengthPipe } from '@marketplace/fields/shared';
import { VideoValue, readVideo } from '../video';

/** Video on a card, where there is room for a few letters. */
@Component({
  selector: 'field-video-card-label',
  imports: [Icon, LengthPipe, TextPipe],
  template: `
    @if (value(); as video) {
      <ds-icon name="video" />
      {{ (video.seconds | length) || ('Video' | text) }}
    }
  `,
})
export class VideoCardLabel {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<VideoValue | undefined, unknown>(undefined, {
    transform: readVideo,
  });
}
