import { Component, input, signal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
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

/** A menu that opens below the button. */
@Component({
  selector: 'listing-share-menu-menu',
  imports: [Button, Icon, Sharing, TextPipe],
  template: `<div class="around">
    <button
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
    @if (sharing.isMenuOpen()) {
      <ul>
        <li>
          <button type="button" (click)="sharing.copy()">
            <ds-icon name="copy" /> {{ 'Copy the link' | text }}
          </button>
        </li>
        @for (target of sharing.targets(); track target.name) {
          <li>
            <a
              [href]="target.url"
              target="_blank"
              rel="noopener"
              (click)="sharing.close()"
              >{{ names[target.name] | text }}</a
            >
          </li>
        }
      </ul>
    }
    <span class="copied" role="status">{{
      (isCopied() ? 'Link copied' : '') | text
    }}</span>
  </div>`,
  styles: `
    ul {
      margin: 0;
      padding: 0;
      list-style: none;
    }
    .around {
      position: relative;
      inline-size: fit-content;
    }
    ul {
      position: absolute;
      inset-block-start: calc(100% + var(--space));
      z-index: 3;
      min-inline-size: 14rem;
      padding: var(--space);
      border: 1px solid var(--color-border);
      border-radius: var(--radius);
      background: var(--color-surface);
      box-shadow: var(--shadow);
    }
    li > * {
      display: flex;
      align-items: center;
      gap: calc(var(--space) * 2);
      inline-size: 100%;
      min-block-size: 44px;
      padding-inline: calc(var(--space) * 3);
      border: 0;
      border-radius: var(--radius);
      background: none;
      color: inherit;
      font: inherit;
      text-decoration: none;
      cursor: pointer;
    }
    @media (hover: hover) {
      li > :hover {
        background: var(--color-background);
      }
    }
  `,
})
export class ShareMenuMenu {
  readonly shared = input.required<Shared>();

  protected readonly names = NAMES;
  protected readonly isCopied = signal(false);
}
