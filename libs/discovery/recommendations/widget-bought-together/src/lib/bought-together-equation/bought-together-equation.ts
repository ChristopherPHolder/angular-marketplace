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

/** Picture plus picture is one price: quick to understand. */
@Component({
  selector: 'discovery-bought-together-equation',
  imports: [
    Button,
    Checkbox,
    ListingPicture,
    ListingTitlePipe,
    MoneyPipe,
    TextPipe,
  ],
  templateUrl: './bought-together-equation.html',
  styles: `
    ul {
      margin: 0;
      padding: 0;
      list-style: none;
    }
    ul {
      display: grid;
      grid-auto-flow: column;
      grid-auto-columns: minmax(0, 12rem);
      gap: calc(var(--space) * 8);
    }
    li {
      position: relative;
      display: grid;
      align-content: start;
      gap: calc(var(--space) * 2);
      font-size: 0.9375rem;
    }
    li:not(:last-child)::after {
      content: '+';
      position: absolute;
      inset-block-start: 3rem;
      inset-inline-end: calc(var(--space) * -6);
      font-size: 1.5rem;
      color: var(--color-text-muted);
    }
    .out entity-listing-picture {
      opacity: 0.4;
    }
    .end {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: calc(var(--space) * 4);
      margin-block-start: calc(var(--space) * 5);
    }
  `,
})
export class BoughtTogetherEquation {
  readonly listings = input.required<readonly Listing[]>();
  readonly leftOut = input.required<readonly string[]>();
  readonly total = input.required<Money>();
  readonly count = input.required<number>();
  readonly canBuy = input.required<boolean>();
  readonly toggled = output<string>();
  readonly added = output<void>();
}
