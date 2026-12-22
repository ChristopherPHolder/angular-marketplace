import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { readText } from '../text';

/** Text on the page of a listing. */
@Component({
  selector: 'field-text-display',
  imports: [TextPipe],
  template: ` {{ value() | text }} `,
})
export class TextDisplay {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<string | undefined, unknown>(undefined, {
    transform: readText,
  });
}
