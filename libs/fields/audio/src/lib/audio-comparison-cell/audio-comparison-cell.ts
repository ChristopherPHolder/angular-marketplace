import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Icon } from '@marketplace/design-system/icon';
import { LengthPipe } from '@marketplace/fields/shared';
import { AudioValue, readAudio } from '../audio';

/** Audio next to other listings. */
@Component({
  selector: 'field-audio-comparison-cell',
  imports: [Icon, LengthPipe, TextPipe],
  template: `
    @if (value(); as audio) {
      <ds-icon name="check" [label]="'Yes' | text" />
      {{ audio.seconds | length }}
    }
  `,
})
export class AudioComparisonCell {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<AudioValue | undefined, unknown>(undefined, {
    transform: readAudio,
  });
}
