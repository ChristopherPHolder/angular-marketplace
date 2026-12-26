import { Component, input, signal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Button } from '@marketplace/design-system/button';
import { Icon } from '@marketplace/design-system/icon';
import { SellerCardOptions } from '../seller-card-options';
import { injectContact } from '../seller-contact';

/** The number of a seller behind a button, and a WhatsApp message that is already begun. */
@Component({
  selector: 'listing-seller-card-phone',
  imports: [Button, Icon, TextPipe],
  template: `@if (isShown()) {
      <a dsButton wide variant="secondary" [href]="'tel:' + contact.dialled()">
        <ds-icon name="phone" [size]="18" /> {{ phone() }}
      </a>
    } @else {
      <button
        type="button"
        dsButton
        wide
        variant="secondary"
        (click)="isShown.set(true)"
      >
        <ds-icon name="phone" [size]="18" />
        {{ 'Show the phone number' | text }}
      </button>
    }
    @if (contact.whatsApp(); as address) {
      <a dsButton wide [href]="address" target="_blank" rel="noopener">
        <ds-icon name="whatsapp" [size]="18" />
        {{ 'Contact on WhatsApp' | text }}
      </a>
    }`,
  styles: `
    :host {
      display: grid;
      gap: calc(var(--space) * 2);
    }
  `,
})
export class SellerCardPhone {
  readonly phone = input.required<string>();
  readonly options = input.required<SellerCardOptions>();
  /** Whether the seller answers chats on that number. */
  readonly takesChats = input(true);
  /** What it is about. Nothing on a page about the seller. */
  readonly title = input<string>();

  protected readonly isShown = signal(false);
  protected readonly contact = injectContact(() => ({
    phone: this.phone(),
    takesChats: this.takesChats(),
    options: this.options(),
    title: this.title(),
  }));
}
