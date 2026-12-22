import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { ShortenedPipe } from '../shortened-pipe';
import { readText } from '../text';

/** Text on a card, where there is room for a few letters. */
@Component({
  selector: 'field-text-card-label',
  imports: [ShortenedPipe, TextPipe],
  template: `
    <span [title]="value() | text">{{ value() | shortened: 28 }}</span>
  `,
})
export class TextCardLabel {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<string | undefined, unknown>(undefined, {
    transform: readText,
  });
}
