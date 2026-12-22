import { Component, computed, input } from '@angular/core';
import {
  AttributeValues,
  groupAttributes,
} from '@marketplace/core/catalog/util';
import { ListingType } from '@marketplace/core/configuration/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Field } from '../field/field';

/** Everything known about a listing, in groups. */
@Component({
  selector: 'core-specifications',
  imports: [Field, TextPipe],
  template: `
    @for (group of groups(); track group.label) {
      <section>
        @if (group.label; as label) {
          <h3>{{ label | text }}</h3>
        }
        <dl>
          @for (entry of group.attributes; track entry.attribute.name) {
            <div>
              <dt>{{ entry.attribute.label | text }}</dt>
              <dd>
                <core-field
                  [attribute]="entry.attribute"
                  [value]="entry.value"
                />
              </dd>
            </div>
          }
        </dl>
      </section>
    }
  `,
  styleUrl: './specifications.scss',
})
export class Specifications {
  readonly type = input.required<ListingType>();
  readonly values = input.required<AttributeValues>();

  protected readonly groups = computed(() =>
    groupAttributes(this.type(), this.values()),
  );
}
