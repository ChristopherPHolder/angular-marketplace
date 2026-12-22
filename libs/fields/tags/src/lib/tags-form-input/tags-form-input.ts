import { Component, input, output } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { TagInput } from '@marketplace/design-system/tag-input';
import { readTags } from '../tags';

/** Tags in the sell form. */
@Component({
  selector: 'field-tags-form-input',
  imports: [TagInput, TextPipe],
  template: `
    <ds-tag-input
      [label]="attribute().label | text"
      [removeLabel]="'Remove' | text"
      [placeholder]="'Such as vintage or handmade' | text"
      [maxLength]="most"
      [suggestions]="attribute().options ?? []"
      [value]="value() ?? []"
      (valueChange)="valueChange.emit(read($event))"
    />
    <p>{{ 'Up to {most} tags help people find it' | text: { most } }}</p>
  `,
  styles: `
    p {
      margin: var(--space) 0 0;
      color: var(--color-text-muted);
      font-size: 0.875em;
    }
  `,
})
export class TagsFormInput {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<readonly string[] | undefined, unknown>(undefined, {
    transform: readTags,
  });
  readonly valueChange = output<readonly string[] | undefined>();

  protected readonly most = 10;
  protected readonly read = readTags;
}
