import {
  Component,
  afterNextRender,
  computed,
  effect,
  inject,
  signal,
} from '@angular/core';
import { AdsStore } from '@marketplace/blocks/ads/data-access';
import { AdsAdLabel } from '@marketplace/blocks/ads/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MediaImage } from '@marketplace/core/media/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { BrowserStorage } from '@marketplace/core/storage/util';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Button } from '@marketplace/design-system/button';
import { Dialog } from '@marketplace/design-system/dialog';
import {
  InterstitialOptions,
  readInterstitialOptions,
} from '../interstitial-options';

/**
 * An ad over the page. It comes once somebody has been there for a while, can
 * always be closed right away, and doesn’t come back for days.
 */
@Component({
  selector: 'blocks-interstitial-widget',
  imports: [AdsAdLabel, Button, Dialog, MarketLink, MediaImage, TextPipe],
  template: `@if (isOpen() && ad(); as shown) {
    @let campaign = shown.campaign;
    @let first = shown.listings[0];
    <ds-dialog
      [open]="true"
      size="medium"
      [heading]="campaign.name"
      [closeLabel]="'Close' | text"
      (openChange)="isOpen.set(false)"
    >
      <div class="picture">
        @if (campaign.picture ?? first.pictures[0]; as picture) {
          <core-media-image
            [picture]="picture"
            [sizes]="{ phone: '90vw', desktop: '36rem' }"
            ratio="16 / 9"
          />
        }
      </div>
      <blocks-ads-ad-label [advertiser]="campaign.advertiserName" />
      <ng-container slot="actions">
        <button
          dsButton
          variant="secondary"
          type="button"
          (click)="isOpen.set(false)"
        >
          {{ 'Not now' | text }}
        </button>
        <a dsButton [coreMarketLink]="'listing/details/' + first.id">{{
          options.label | text
        }}</a>
      </ng-container>
    </ds-dialog>
  }`,
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
    .picture {
      overflow: hidden;
      margin-block-end: calc(var(--space) * 3);
      border-radius: var(--radius);
      background: var(--color-border);
    }
  `,
})
export class InterstitialWidget {
  private readonly widget = injectWidget<InterstitialOptions>();
  private readonly store = inject(AdsStore);
  private readonly storage = inject(BrowserStorage);
  protected readonly options = readInterstitialOptions(this.widget.options);
  private readonly loaded = this.store.ad({
    placement: this.options.placement,
    position: this.options.position,
  });
  /** Nothing as well when it can't be loaded: nobody misses an ad. */
  protected readonly ad = computed(() =>
    this.loaded.hasValue() ? this.loaded.value() : null,
  );
  protected readonly isOpen = signal(false);
  private readonly isReady = signal(false);

  constructor() {
    // The server has nobody to wait for.
    afterNextRender(() => this.isReady.set(true));
    effect((onCleanup) => {
      const ad = this.ad();
      if (!this.isReady() || !ad) return;
      const timer = setTimeout(
        () => this.come(ad.campaign.id),
        this.options.seconds * 1000,
      );
      onCleanup(() => clearTimeout(timer));
    });
  }

  private come(id: string): void {
    const seen = this.storage.get<Record<string, number>>('ads-seen') ?? {};
    const isRecent = (at = 0) =>
      Date.now() - at < this.options.days * 86_400_000;
    if (isRecent(seen[id])) return;
    const others = Object.entries(seen).filter(([, at]) => isRecent(at));
    this.storage.set('ads-seen', {
      ...Object.fromEntries(others),
      [id]: Date.now(),
    });
    this.isOpen.set(true);
  }
}
