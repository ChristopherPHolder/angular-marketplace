import {
  DOCUMENT,
  Component,
  computed,
  inject,
  input,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { Button } from '@marketplace/design-system/button';
import { Icon } from '@marketplace/design-system/icon';
import { buildQuery } from '@marketplace/toolkit/urls';
import { checkPhone } from '@marketplace/toolkit/validation';
import { SellerCardOptions } from '../seller-card-options';

/** The number of a seller behind a button, and a WhatsApp message that is already begun. */
@Component({
  selector: 'listing-seller-card-phone',
  imports: [Button, Icon, TextPipe],
  template: `@if (isShown()) {
      <a dsButton wide variant="secondary" [href]="'tel:' + dialled()">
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
    @if (whatsApp(); as address) {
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

  private readonly texts = inject(Texts);
  private readonly page = inject(DOCUMENT).location;
  protected readonly isShown = signal(false);

  /** With the country, or `undefined` when nobody knows which one it is. */
  private readonly international = computed(() => {
    const { callingCode } = this.options();
    const hasCountry = /^\s*(\+|00)/.test(this.phone());
    if (!hasCountry && !callingCode) return undefined;
    const checked = checkPhone(this.phone(), callingCode);
    return checked.valid ? checked.value : undefined;
  });
  protected readonly dialled = computed(
    () => this.international() ?? this.phone().replace(/[^\d+]/g, ''),
  );
  protected readonly whatsApp = computed(() => {
    const number = this.international();
    const isOffered =
      this.takesChats() && this.options().contact === 'phone-and-whatsapp';
    if (!isOffered || !number) return '';
    const greeting = this.texts.text(this.options().greeting);
    const text = [greeting, this.title(), this.page.href]
      .filter(Boolean)
      .join(' ');
    return `https://wa.me/${number.slice(1)}?${buildQuery({ text })}`;
  });
}
