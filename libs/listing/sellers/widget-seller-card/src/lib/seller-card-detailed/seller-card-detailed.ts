import { Component, input, output } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Avatar } from '@marketplace/design-system/avatar';
import { Badge } from '@marketplace/design-system/badge';
import { Button } from '@marketplace/design-system/button';
import { Icon } from '@marketplace/design-system/icon';
import { Link } from '@marketplace/design-system/link';
import { Rating } from '@marketplace/design-system/rating';
import { Seller } from '@marketplace/entities/seller/model';
import { SellerTitlePipe } from '@marketplace/entities/seller/ui';
import { SellerCardOptions } from '../seller-card-options';
import { SellerCardPhone } from '../seller-card-phone/seller-card-phone';

/** Everything that makes somebody trustworthy, in a box. */
@Component({
  selector: 'listing-seller-card-detailed',
  imports: [
    Avatar,
    Badge,
    Button,
    DatePipe,
    Icon,
    Link,
    MarketLink,
    NumberPipe,
    Rating,
    SellerCardPhone,
    SellerTitlePipe,
    TextPipe,
  ],
  templateUrl: './seller-card-detailed.html',
  styles: `
    article {
      display: grid;
      gap: calc(var(--space) * 4);
      padding: calc(var(--space) * 5);
      border: 1px solid var(--color-border);
      border-radius: var(--radius);
      background: var(--color-surface);
    }
    .head {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: calc(var(--space) * 3);
    }
    .head > div {
      flex: 1 1 9rem;
    }
    p {
      margin: 0;
      text-wrap: pretty;
    }
    .answers {
      color: var(--color-text-muted);
    }
    dl {
      display: flex;
      flex-wrap: wrap;
      gap: calc(var(--space) * 2) calc(var(--space) * 6);
      margin: 0;
    }
    dt {
      color: var(--color-text-muted);
      font-size: 0.8125rem;
    }
    dd {
      margin: 0;
      font-weight: 600;
    }
    a {
      font: 600 1.125rem var(--font-heading);
    }
    .rating {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: calc(var(--space) * 2);
      color: var(--color-text-muted);
      font-size: 0.875rem;
    }
  `,
})
export class SellerCardDetailed {
  readonly seller = input.required<Seller>();
  readonly canWrite = input.required<boolean>();
  readonly options = input.required<SellerCardOptions>();
  /** What they sell on this page. */
  readonly about = input<string>();
  readonly asked = output<void>();
}
