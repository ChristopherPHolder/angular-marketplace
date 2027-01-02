import { Component, computed, inject } from '@angular/core';
import { Ad, AdsStore } from '@marketplace/blocks/ads/data-access';
import { AdsAdLabel } from '@marketplace/blocks/ads/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Button } from '@marketplace/design-system/button';
import { Video } from '@marketplace/design-system/video';
import { VideoAdOptions, readVideoAdOptions } from '../video-ad-options';

/**
 * An ad to watch, from the newest campaign that has a video. It never starts
 * by itself.
 */
@Component({
  selector: 'blocks-video-ad-widget',
  imports: [AdsAdLabel, Button, MarketLink, TextPipe, Video],
  template: `@if (ad(); as shown) {
    @let campaign = shown.campaign;
    @let first = filmed(shown);
    <aside
      [attr.aria-label]="
        'Ad from {name}' | text: { name: campaign.advertiserName }
      "
    >
      <ds-video
        cover
        ratio="16 / 9"
        [src]="first.videoAddress ?? ''"
        [poster]="campaign.picture?.src ?? first.pictures[0]?.src"
        [label]="campaign.name"
        [playLabel]="'Play' | text"
      />
      <div class="bar">
        <div class="words">
          <blocks-ads-ad-label [advertiser]="campaign.advertiserName" />
          <h3>{{ campaign.name }}</h3>
        </div>
        <a dsButton [coreMarketLink]="'listing/details/' + first.id">{{
          options.label | text
        }}</a>
      </div>
    </aside>
  }`,
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
    aside {
      overflow: hidden;
      max-inline-size: 56rem;
      margin-inline: auto;
      border-radius: var(--radius);
      background: var(--color-text);
      color: var(--color-background);
    }
    h3 {
      margin: 0;
    }
    h3 {
      font: 700 1.25rem / 1.2 var(--font-heading);
      text-wrap: balance;
    }
    .bar {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: calc(var(--space) * 3) calc(var(--space) * 6);
      padding: calc(var(--space) * 4);
      --color-text-muted: currentcolor;
    }
    .words {
      display: grid;
      gap: calc(var(--space) * 1.5);
    }
  `,
})
export class VideoAdWidget {
  private readonly widget = injectWidget<VideoAdOptions>();
  private readonly store = inject(AdsStore);
  protected readonly options = readVideoAdOptions(this.widget.options);
  private readonly loaded = this.store.ad({
    placement: this.options.placement,
    position: 1,
    isFilmed: true,
  });
  /** Nothing as well when it can't be loaded: nobody misses an ad. */
  protected readonly ad = computed(() =>
    this.loaded.hasValue() ? this.loaded.value() : null,
  );
  protected readonly filmed = ({ listings }: Ad) =>
    listings.find(({ videoAddress }) => videoAddress) ?? listings[0];
}
