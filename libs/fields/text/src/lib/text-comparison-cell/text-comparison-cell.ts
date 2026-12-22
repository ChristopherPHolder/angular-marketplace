import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { readText } from '../text';

/** Text next to other listings. */
@Component({
  selector: 'field-text-comparison-cell',
  imports: [TextPipe],
  template: ` {{ value() | text }} `,
})
export class TextComparisonCell {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<string | undefined, unknown>(undefined, {
    transform: readText,
  });
}
