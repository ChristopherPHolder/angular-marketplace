import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { ShortenedPipe } from '../shortened-pipe';
import { readText } from '../text';

/** Text in a table, one line high. */
@Component({
  selector: 'field-text-table-cell',
  imports: [ShortenedPipe, TextPipe],
  template: `
    <span [title]="value() | text">{{ value() | shortened: 40 }}</span>
  `,
  styles: `
    :host {
      display: block;
      white-space: nowrap;
    }
  `,
})
export class TextTableCell {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<string | undefined, unknown>(undefined, {
    transform: readText,
  });
}
