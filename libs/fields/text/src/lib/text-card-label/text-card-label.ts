import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { BriefPipe } from '../brief-pipe';
import { readText } from '../text';

/** Text on a card, where there is room for a few letters. */
@Component({
  selector: 'field-text-card-label',
  imports: [BriefPipe],
  template: `
    <span [title]="value() | brief: attribute().settings : 'column'">{{
      value() | brief: attribute().settings : 'card'
    }}</span>
  `,
})
export class TextCardLabel {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<string | undefined, unknown>(undefined, {
    transform: readText,
  });
}
