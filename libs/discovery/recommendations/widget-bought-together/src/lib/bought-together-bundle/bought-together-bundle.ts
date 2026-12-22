import { Component, input, output } from '@angular/core';
import { MoneyPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Button } from '@marketplace/design-system/button';
import { Checkbox } from '@marketplace/design-system/checkbox';
import { Listing } from '@marketplace/entities/listing/model';
import {
  ListingPicture,
  ListingTitlePipe,
} from '@marketplace/entities/listing/ui';
import { Money } from '@marketplace/toolkit/money';

/** One box with everything in it, like a parcel. */
@Component({
  selector: 'discovery-bought-together-bundle',
  imports: [
    Button,
    Checkbox,
    ListingPicture,
    ListingTitlePipe,
    MoneyPipe,
    TextPipe,
  ],
  templateUrl: './bought-together-bundle.html',
  styles: `
    .box {
      display: grid;
      gap: calc(var(--space) * 5);
      padding: calc(var(--space) * 5);
      border: 1px solid var(--color-border);
      border-radius: var(--radius);
      background: var(--color-surface);
    }
    .pictures {
      display: flex;
    }
    .pictures > * {
      flex: 0 1 8rem;
      border: 3px solid var(--color-surface);
      border-radius: var(--radius);
      overflow: hidden;
    }
    .pictures > * + * {
      margin-inline-start: calc(var(--space) * -6);
    }
    .out {
      opacity: 0.4;
    }
    .choices {
      display: grid;
      gap: calc(var(--space) * 2);
      align-content: start;
    }
    .end {
      display: grid;
      gap: calc(var(--space) * 3);
      align-content: center;
    }
    @container (width >= 44rem) {
      .box {
        grid-template-columns: auto 1fr auto;
        align-items: center;
      }
    }
  `,
})
export class BoughtTogetherBundle {
  readonly listings = input.required<readonly Listing[]>();
  readonly leftOut = input.required<readonly string[]>();
  readonly total = input.required<Money>();
  readonly count = input.required<number>();
  readonly canBuy = input.required<boolean>();
  readonly toggled = output<string>();
  readonly added = output<void>();
}
