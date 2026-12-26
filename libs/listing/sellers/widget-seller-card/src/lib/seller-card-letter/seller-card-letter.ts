import { Component, input, signal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Button } from '@marketplace/design-system/button';
import { Dialog } from '@marketplace/design-system/dialog';
import { Icon } from '@marketplace/design-system/icon';
import { SellerCardLetterForm } from '../seller-card-letter-form/seller-card-letter-form';

/** A button, and behind it a form that reaches the seller without an account. */
@Component({
  selector: 'listing-seller-card-letter',
  imports: [Button, Dialog, Icon, SellerCardLetterForm, TextPipe],
  template: `<button type="button" dsButton wide (click)="isOpen.set(true)">
      <ds-icon name="mail" [size]="18" /> {{ 'Email' | text }}
    </button>
    <ds-dialog
      [(open)]="isOpen"
      [heading]="'Write to the seller' | text"
      [closeLabel]="'Close' | text"
    >
      @if (isOpen()) {
        <listing-seller-card-letter-form
          [sellerId]="sellerId()"
          [listingId]="listingId()"
          [privacyAt]="privacyAt()"
        />
      }
    </ds-dialog>`,
})
export class SellerCardLetter {
  readonly sellerId = input.required<string>();
  readonly listingId = input<string>();
  readonly privacyAt = input('');

  protected readonly isOpen = signal(false);
}
