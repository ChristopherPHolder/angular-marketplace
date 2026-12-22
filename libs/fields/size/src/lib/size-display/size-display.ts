import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { readSize } from '../size';
import { SizePipe } from '../size-pipe';

/** Size on the page of a listing. */
@Component({
  selector: 'field-size-display',
  imports: [SizePipe],
  template: `
    @if (value(); as size) {
      <span class="size">{{ size | size: attribute().unit }}</span>
    }
  `,
  styles: `
    .size {
      display: inline-block;
      min-inline-size: 2em;
      padding: var(--space) calc(var(--space) * 2);
      border: 1px solid var(--color-border);
      border-radius: var(--radius);
      text-align: center;
      font-weight: 600;
    }
  `,
})
export class SizeDisplay {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<string | undefined, unknown>(undefined, {
    transform: readSize,
  });
}
