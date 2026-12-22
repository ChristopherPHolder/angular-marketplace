import { Component, input } from '@angular/core';
import { Field } from '@marketplace/core/catalog/ui';
import { AttributeWithValue } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Chip, ChipGroup } from '@marketplace/design-system/chip';
import { KeyFactsOptions } from '../key-facts-options';

/** Only the values, for facts that explain themselves. */
@Component({
  selector: 'listing-key-facts-chips',
  imports: [Chip, ChipGroup, Field, TextPipe],
  template: `<ds-chip-group [label]="options().title | text">
    @for (fact of facts(); track fact.attribute.name) {
      <ds-chip [attr.title]="fact.attribute.label | text"
        ><core-field
          surface="card-label"
          [attribute]="fact.attribute"
          [value]="fact.value"
      /></ds-chip>
    }
  </ds-chip-group>`,
})
export class KeyFactsChips {
  readonly options = input.required<KeyFactsOptions>();
  readonly facts = input.required<readonly AttributeWithValue[]>();
}
