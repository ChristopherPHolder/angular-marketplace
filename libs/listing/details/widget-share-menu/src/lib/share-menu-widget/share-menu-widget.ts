import { Component, DOCUMENT, computed, inject, signal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { Tracker } from '@marketplace/core/tracking/util';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Button } from '@marketplace/design-system/button';
import { Icon } from '@marketplace/design-system/icon';
import { Shared, Sharing } from '@marketplace/interactions/sharing';
import { DetailsStore } from '@marketplace/listing/details/data-access';
import { ShareMenuOptions, readShareMenuOptions } from '../share-menu-options';

/** What people call the ways to send something. */
const NAMES = {
  email: 'Email',
  sms: 'Text message',
  whatsapp: 'WhatsApp',
  telegram: 'Telegram',
  facebook: 'Facebook',
  x: 'X',
} as const;

/** Tells somebody else about this listing. */
@Component({
  selector: 'listing-share-menu-widget',
  imports: [Button, Icon, Sharing, TextPipe, WidgetFrame],
  templateUrl: './share-menu-widget.html',
  styles: `
    :host {
      display: block;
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
})
export class ShareMenuWidget {
  private readonly widget = injectWidget<ShareMenuOptions>();
  private readonly store = inject(DetailsStore);
  private readonly document = inject(DOCUMENT);
  private readonly texts = inject(Texts);
  private readonly tracker = inject(Tracker);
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

  /** That it was shared, and not where or with whom. */
  protected count(): void {
    this.tracker.track({
      type: 'click',
      target: 'link.share',
      listing: this.listingId,
    });
  }
}
