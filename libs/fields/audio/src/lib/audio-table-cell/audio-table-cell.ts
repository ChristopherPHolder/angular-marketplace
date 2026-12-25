import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { LengthPipe } from '@marketplace/fields/shared';
import { AudioValue, readAudio } from '../audio';

/** Audio in a table, one line high. */
@Component({
  selector: 'field-audio-table-cell',
  imports: [LengthPipe, TextPipe],
  template: `
    @if (value(); as audio) {
      {{ audio.title || 'Audio' | text }} {{ audio.seconds | length }}
    }
  `,
})
export class AudioTableCell {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<AudioValue | undefined, unknown>(undefined, {
    transform: readAudio,
  });
}
