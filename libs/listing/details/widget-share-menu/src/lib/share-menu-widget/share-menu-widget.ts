import { Component, DOCUMENT, computed, inject, signal } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Button } from '@marketplace/design-system/button';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { Icon } from '@marketplace/design-system/icon';
import { Shared, Sharing } from '@marketplace/interactions/sharing';
import { DetailsStore } from '@marketplace/listing/details/data-access';
import { ShareMenuOptions, readShareMenuOptions } from '../share-menu-options';
import { ShareMenuSkeleton } from '../share-menu-skeleton/share-menu-skeleton';

/** What people call the ways to send something. */
const NAMES = {
  email: 'Email',
  sms: 'Text message',
  whatsapp: 'WhatsApp',
  telegram: 'Telegram',
  facebook: 'Facebook',
} as const;

/** Tells somebody else about this listing. */
@Component({
  selector: 'listing-share-menu-widget',
  imports: [
    Button,
    EmptyState,
    ErrorMessage,
    Icon,
    ShareMenuSkeleton,
    Sharing,
    TextPipe,
  ],
  templateUrl: './share-menu-widget.html',
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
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
  host: { '[hidden]': `options.whenEmpty === 'hide' && (!listingId)` },
})
export class ShareMenuWidget {
  private readonly widget = injectWidget<ShareMenuOptions>();
  private readonly store = inject(DetailsStore);
  private readonly document = inject(DOCUMENT);
  private readonly texts = inject(Texts);
  protected readonly listingId = this.widget.context['listingId'];
  protected readonly options = readShareMenuOptions(this.widget.options);
  protected readonly listing = this.store.one(() => this.listingId);
  protected readonly shared = computed(
    (): Shared => ({
      title: this.listing.value()?.title ?? '',
      text: this.texts.text(this.options.text),
      url: this.document.location.href,
    }),
  );
  protected readonly names = NAMES;
  protected readonly isCopied = signal(false);
}
