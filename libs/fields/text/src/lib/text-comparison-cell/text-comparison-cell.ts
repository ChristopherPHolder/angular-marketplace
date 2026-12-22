import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { BriefPipe } from '../brief-pipe';
import { readText } from '../text';

/** Text next to other listings. */
@Component({
  selector: 'field-text-comparison-cell',
  imports: [BriefPipe],
  template: `
    <p [title]="value() ?? ''">
      {{ value() | brief: attribute().settings : 'column' }}
    </p>
  `,
  styles: `
    p {
      margin: 0;
    }
  `,
})
export class TextComparisonCell {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<string | undefined, unknown>(undefined, {
    transform: readText,
  });
}
