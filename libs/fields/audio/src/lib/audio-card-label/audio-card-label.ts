import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Icon } from '@marketplace/design-system/icon';
import { LengthPipe } from '@marketplace/fields/shared';
import { AudioValue, readAudio } from '../audio';

/** Audio on a card, where there is room for a few letters. */
@Component({
  selector: 'field-audio-card-label',
  imports: [Icon, LengthPipe, TextPipe],
  template: `
    @if (value(); as audio) {
      <ds-icon name="play" />
      {{ (audio.seconds | length) || ('Listen' | text) }}
    }
  `,
})
export class AudioCardLabel {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<AudioValue | undefined, unknown>(undefined, {
    transform: readAudio,
  });
}
