import { Component, input, signal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { BottomSheet } from '@marketplace/design-system/bottom-sheet';
import { Button } from '@marketplace/design-system/button';
import { Icon } from '@marketplace/design-system/icon';
import { Shared, Sharing } from '@marketplace/interactions/sharing';

/** What people call the ways to send something. */
const NAMES = {
  email: 'Email',
  sms: 'Text message',
  whatsapp: 'WhatsApp',
  telegram: 'Telegram',
  facebook: 'Facebook',
} as const;

/** A sheet from the bottom edge, for thumbs. */
@Component({
  selector: 'listing-share-menu-sheet',
  imports: [BottomSheet, Button, Icon, Sharing, TextPipe],
  template: `<button
      type="button"
      dsButton
      variant="secondary"
      [interactionSharing]="shared()"
      choice="own-menu"
      #sharing="interactionSharing"
      (shared)="isCopied.set($event === 'copied')"
    >
      <ds-icon name="share" /> {{ 'Share' | text }}
    </button>
    <span class="copied" role="status">{{
      (isCopied() ? 'Link copied' : '') | text
    }}</span>
    <ds-bottom-sheet
      [heading]="'Share' | text"
      [closeLabel]="'Close' | text"
      [open]="sharing.isMenuOpen()"
      (openChange)="$event || sharing.close()"
    >
      <p>{{ shared().title }}</p>
      <div class="tiles">
        @for (target of sharing.targets(); track target.name) {
          <a
            [href]="target.url"
            target="_blank"
            rel="noopener"
            (click)="sharing.close()"
            >{{ names[target.name] | text }}</a
          >
        }
      </div>
      <button type="button" dsButton wide (click)="sharing.copy()">
        <ds-icon name="copy" /> {{ 'Copy the link' | text }}
      </button>
    </ds-bottom-sheet>`,
  styles: `
    p {
      margin: 0 0 calc(var(--space) * 4);
      font-weight: 600;
    }
    .tiles {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(6rem, 1fr));
      gap: calc(var(--space) * 2);
      margin-block-end: calc(var(--space) * 4);
    }
    .tiles a {
      display: grid;
      place-items: center;
      min-block-size: 4.5rem;
      border-radius: var(--radius);
      background: var(--color-background);
      color: inherit;
      font-size: 0.875rem;
      text-decoration: none;
    }
  `,
})
export class ShareMenuSheet {
  readonly shared = input.required<Shared>();

  protected readonly names = NAMES;
  protected readonly isCopied = signal(false);
}
