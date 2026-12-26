import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Icon } from '@marketplace/design-system/icon';
import { LengthPipe } from '@marketplace/fields/shared';
import { VideoValue, readVideo } from '../video';

/** Video next to other listings. */
@Component({
  selector: 'field-video-comparison-cell',
  imports: [Icon, LengthPipe, TextPipe],
  template: `
    @if (value(); as video) {
      <ds-icon name="check" [label]="'Yes' | text" />
      {{ video.seconds | length }}
    }
  `,
})
export class VideoComparisonCell {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<VideoValue | undefined, unknown>(undefined, {
    transform: readVideo,
  });
}
