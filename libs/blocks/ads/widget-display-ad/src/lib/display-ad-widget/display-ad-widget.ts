import { Component, computed, inject } from '@angular/core';
import { AdsStore } from '@marketplace/blocks/ads/data-access';
import { AdsAdLabel } from '@marketplace/blocks/ads/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MediaImage } from '@marketplace/core/media/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Icon } from '@marketplace/design-system/icon';
import { DisplayAdOptions, readDisplayAdOptions } from '../display-ad-options';

/** Only from the server the page came from. */
const OWN_FILE = /^\/(?!\/)[\w./-]+$/;

/**
 * An ad with a picture, in one of the three usual sizes: one the market sold
 * itself, or else a campaign that is running. While there is neither, a market
 * can offer the space.
 */
@Component({
  selector: 'blocks-display-ad-widget',
  imports: [AdsAdLabel, Icon, MarketLink, MediaImage, TextPipe],
  templateUrl: './display-ad-widget.html',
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
  protected readonly booked = computed(() => {
    const one = this.options.booked[this.options.position - 1];
    if (!one?.address.startsWith('https://')) return undefined;
    return { ...one, picture: ownFile(one.picture) };
  });
  /** Only once it is certain, so that no offer makes room for an ad. */
  protected readonly isFree = computed(
    () => !!this.options.offerTitle && !this.loaded.isLoading() && !this.ad(),
  );
  protected readonly offerPicture = computed(() =>
    ownFile(this.options.offerPicture),
  );
}

const ownFile = (address: string | undefined) =>
  address && OWN_FILE.test(address) ? address : undefined;
