import { Component, input, signal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Button } from '@marketplace/design-system/button';
import { Chip, ChipGroup } from '@marketplace/design-system/chip';
import { SellerBadgesOptions } from '../seller-badges-options';
import { SellerBadgesTag } from '../seller-badges-tag';

/** The first few, and how many more there are. */
@Component({
  selector: 'listing-seller-badges-compact',
  imports: [Button, Chip, ChipGroup, TextPipe],
  template: `<ds-chip-group [label]="options().title | text">
      @for (tag of isOpen() ? tags() : tags().slice(0, FEW); track tag.name) {
        <ds-chip>{{ tag.name | text }}</ds-chip>
      }
    </ds-chip-group>
    @if (!isOpen() && tags().length > FEW) {
      <button
        type="button"
        dsButton
        variant="ghost"
        size="small"
        (click)="isOpen.set(true)"
      >
        {{ '{count} more' | text: { count: tags().length - FEW } }}
      </button>
    }`,
})
export class SellerBadgesCompact {
  readonly options = input.required<SellerBadgesOptions>();
  readonly tags = input.required<readonly SellerBadgesTag[]>();

  protected readonly FEW = 3;
  protected readonly isOpen = signal(false);
}
