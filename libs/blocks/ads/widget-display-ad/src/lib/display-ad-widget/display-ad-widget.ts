import { Component, computed, inject } from '@angular/core';
import { AdsStore } from '@marketplace/blocks/ads/data-access';
import { AdsAdLabel } from '@marketplace/blocks/ads/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MediaImage } from '@marketplace/core/media/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Icon } from '@marketplace/design-system/icon';
import { DisplayAdOptions, readDisplayAdOptions } from '../display-ad-options';

/** An ad with a picture, in one of the three usual sizes. */
@Component({
  selector: 'blocks-display-ad-widget',
  imports: [AdsAdLabel, Icon, MarketLink, MediaImage, TextPipe],
  template: `@if (ad(); as shown) {
    @let campaign = shown.campaign;
    @let first = shown.listings[0];
    <aside
      [attr.data-size]="options.size"
      [attr.aria-label]="
        'Ad from {name}' | text: { name: campaign.advertiserName }
      "
    >
      <div class="picture">
        @if (campaign.picture ?? first.pictures[0]; as picture) {
          <core-media-image
            ratio="auto"
            [picture]="picture"
            [sizes]="{ phone: '100vw', desktop: '40vw' }"
          />
        }
      </div>
      <div class="words">
        <blocks-ads-ad-label [campaign]="campaign" />
        <h3>
          <a [coreMarketLink]="'listing/details/' + first.id">{{
            campaign.name
          }}</a>
        </h3>
        <span class="go"
          >{{ options.label | text }} <ds-icon name="arrow-right"
        /></span>
      </div>
    </aside>
  }`,
  styleUrl: './display-ad-widget.scss',
})
export class DisplayAdWidget {
  private readonly widget = injectWidget<DisplayAdOptions>();
  private readonly store = inject(AdsStore);
  protected readonly options = readDisplayAdOptions(this.widget.options);
  private readonly loaded = this.store.ad({
    placement: this.options.placement,
    position: this.options.position,
  });
  /** Nothing as well when it can't be loaded: nobody misses an ad. */
  protected readonly ad = computed(() =>
    this.loaded.hasValue() ? this.loaded.value() : null,
  );
}
