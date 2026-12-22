import { Component, input, output } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Button } from '@marketplace/design-system/button';
import { Icon } from '@marketplace/design-system/icon';
import { NumberInput } from '@marketplace/design-system/number-input';
import { ListingRow } from '@marketplace/entities/listing/ui';
import { BagItem, BagLine } from '@marketplace/purchase/bag/data-access';

/** One line for each thing, with how many of it. */
@Component({
  selector: 'purchase-bag-page-main-section',
  imports: [Button, Icon, ListingRow, NumberInput, TextPipe],
  templateUrl: './bag-page-main-section.html',
  styles: `
    ul {
      display: grid;
      gap: calc(var(--space) * 4);
      margin: 0;
      padding: 0;
      list-style: none;
    }
    .actions {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: calc(var(--space) * 2);
    }
  `,
})
export class BagPageMainSection {
  readonly items = input.required<readonly BagItem[]>();
  readonly changed = output<BagLine>();
  readonly asideForLater = output<string>();
}
