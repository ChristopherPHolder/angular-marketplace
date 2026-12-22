import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Avatar } from '@marketplace/design-system/avatar';
import { Person, readPerson } from '../person';

/** Person on the page of a listing. */
@Component({
  selector: 'field-person-display',
  imports: [Avatar, TextPipe],
  template: `
    @if (value(); as person) {
      <!-- The name is right next to it. -->
      <ds-avatar
        aria-hidden="true"
        [name]="person.name"
        [image]="person.photo ?? ''"
      />
      <span>
        {{ person.name }}
        @if (person.role; as role) {
          <span class="role">{{ role | text }}</span>
        }
      </span>
    }
  `,
  styles: `
    :host {
      display: inline-flex;
      align-items: center;
      gap: calc(var(--space) * 2);
    }
    .role {
      display: block;
      color: var(--color-text-muted);
      font-size: 0.875em;
    }
  `,
})
export class PersonDisplay {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<Person | undefined, unknown>(undefined, {
    transform: readPerson,
  });
}
