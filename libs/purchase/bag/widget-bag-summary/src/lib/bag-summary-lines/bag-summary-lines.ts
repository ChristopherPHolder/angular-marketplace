import { Component, input, output } from '@angular/core';
import { MoneyPipe, TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Button } from '@marketplace/design-system/button';
import { Icon } from '@marketplace/design-system/icon';
import { Image } from '@marketplace/design-system/image';
import { Link } from '@marketplace/design-system/link';
import { NumberInput } from '@marketplace/design-system/number-input';
import { ListingTitlePipe } from '@marketplace/entities/listing/ui';
import { BagItem } from '@marketplace/purchase/bag/data-access';

/** Everything in the bag, with how many of each. */
@Component({
  selector: 'purchase-bag-summary-lines',
  imports: [
    Button,
    Icon,
    Image,
    Link,
    ListingTitlePipe,
    MarketLink,
    MoneyPipe,
    NumberInput,
    TextPipe,
  ],
  templateUrl: './bag-summary-lines.html',
  styles: `
    ul {
      margin: 0;
      padding: 0;
      list-style: none;
    }
    li {
      display: grid;
      grid-template-columns: 4rem 1fr;
      gap: calc(var(--space) * 3);
      padding-block: calc(var(--space) * 3);
      border-block-end: 1px solid var(--color-border);
    }
    ds-image {
      overflow: hidden;
      border-radius: var(--radius);
    }
    span {
      display: block;
      color: var(--color-text-muted);
    }
    .many {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: calc(var(--space) * 2);
      margin-block-start: calc(var(--space) * 2);
    }
  `,
})
export class BagSummaryLines {
  readonly items = input.required<readonly BagItem[]>();
  readonly changed = output<{
    readonly listingId: string;
    readonly quantity: number;
  }>();
}
