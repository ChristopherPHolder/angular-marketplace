import { Component, input, output } from '@angular/core';
import { MoneyPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Button } from '@marketplace/design-system/button';
import { Checkbox } from '@marketplace/design-system/checkbox';
import { Listing } from '@marketplace/entities/listing/model';
import { ListingTitlePipe } from '@marketplace/entities/listing/ui';
import { Money } from '@marketplace/toolkit/money';

/** One line for each, with a box to tick, for the side of a page. */
@Component({
  selector: 'discovery-bought-together-list',
  imports: [Button, Checkbox, ListingTitlePipe, MoneyPipe, TextPipe],
  template: `<ul>
      @for (listing of listings(); track listing.id) {
        <li>
          <ds-checkbox
            [checked]="!leftOut().includes(listing.id)"
            (checkedChange)="toggled.emit(listing.id)"
            [label]="listing | listingTitle"
          />
          <span>{{ listing.price | money }}</span>
        </li>
      }
    </ul>
    <p class="total">
      {{ 'Together' | text }} <strong>{{ total() | money }}</strong>
    </p>
    @if (canBuy()) {
      <button
        type="button"
        dsButton
        [disabled]="!count()"
        (click)="added.emit()"
      >
        {{ 'Put {count} in the bag' | text: { count: count() } }}
      </button>
    }`,
  styles: `
    :host {
      display: grid;
      gap: calc(var(--space) * 3);
      justify-items: start;
    }
    ul {
      margin: 0;
      padding: 0;
      list-style: none;
    }
    ul {
      inline-size: 100%;
    }
    li {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: calc(var(--space) * 3);
      padding-block: calc(var(--space) * 2);
      border-block-end: 1px solid var(--color-border);
    }
  `,
})
export class BoughtTogetherList {
  readonly listings = input.required<readonly Listing[]>();
  readonly leftOut = input.required<readonly string[]>();
  readonly total = input.required<Money>();
  readonly count = input.required<number>();
  readonly canBuy = input.required<boolean>();
  readonly toggled = output<string>();
  readonly added = output<void>();
}
