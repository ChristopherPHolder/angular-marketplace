import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Chip, ChipGroup } from '@marketplace/design-system/chip';
import { SellerBadgesOptions } from '../seller-badges-options';
import { SellerBadgesTag } from '../seller-badges-tag';

/** All of them, one chip each. */
@Component({
  selector: 'listing-seller-badges-chips',
  imports: [Chip, ChipGroup, TextPipe],
  template: `<ds-chip-group [label]="options().title | text">
    @for (tag of tags(); track tag.name) {
      <ds-chip>{{ tag.name | text }}</ds-chip>
    }
  </ds-chip-group>`,
})
export class SellerBadgesChips {
  readonly options = input.required<SellerBadgesOptions>();
  readonly tags = input.required<readonly SellerBadgesTag[]>();
}
