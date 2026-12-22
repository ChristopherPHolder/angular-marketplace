import { Component, input, output } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Button } from '@marketplace/design-system/button';
import { Icon } from '@marketplace/design-system/icon';
import { Seller } from '@marketplace/entities/seller/model';
import { SellerCard } from '@marketplace/entities/seller/ui';

/** Everything that was saved, with the newest first. */
@Component({
  selector: 'discovery-saved-sellers-page-cards',
  imports: [Button, Icon, SellerCard, TextPipe],
  template: `<ul>
    @for (seller of items(); track seller.id) {
      <li>
        <entity-seller-card
          [seller]="seller"
          [link]="'listing/sellers/' + seller.id"
        />
        <button
          type="button"
          dsButton
          size="small"
          variant="ghost"
          (click)="letGo.emit(seller.id)"
        >
          <ds-icon name="heart" [filled]="true" [size]="16" />
          {{ 'Let go' | text }}
        </button>
      </li>
    }
  </ul>`,
  styles: `
    ul {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(min(100%, 16rem), 1fr));
      gap: calc(var(--space) * 5);
      margin: 0;
      padding: 0;
      list-style: none;
    }
    li {
      display: grid;
      align-content: space-between;
      justify-items: start;
      gap: calc(var(--space) * 2);
    }
    li > :first-child {
      inline-size: 100%;
    }
  `,
})
export class SavedSellersPageCards {
  readonly items = input.required<readonly Seller[]>();
  readonly letGo = output<string>();
}
